import { useRef, useState } from 'react';
import { Camera } from 'react-camera-pro';
import { PDFDocument } from 'pdf-lib';
import { api } from '../api/client';
import '../styles/scanner.css';

export default function DocumentScanner({ caseId, onScanComplete }) {
  const camera = useRef(null);
  const [scannedPages, setScannedPages] = useState([]);
  const [currentPage, setCurrentPage] = useState(null);
  const [mode, setMode] = useState('camera'); // 'camera', 'crop', 'review'
  const [facingMode, setFacingMode] = useState('environment'); // Back camera
  const [uploading, setUploading] = useState(false);

  // ============ AUTO CAPTURE ============
  const autoCapture = async () => {
    console.log('🎥 Auto-capturing document...');
    const imageSrc = camera.current?.takePhoto();
    if (!imageSrc) return;

    // Detect document edges + auto-crop
    const cropped = await detectAndCrop(imageSrc);

    setCurrentPage({
      original: imageSrc,
      cropped: cropped,
      timestamp: new Date()
    });

    setMode('crop');
  };

  // ============ MANUAL CAPTURE ============
  const manualCapture = async () => {
    console.log('📸 Manual capture...');
    const imageSrc = camera.current?.takePhoto();
    if (!imageSrc) return;

    setCurrentPage({
      original: imageSrc,
      cropped: imageSrc,
      timestamp: new Date()
    });

    setMode('crop');
  };

  // ============ GALLERY UPLOAD ============
  const handleGalleryUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const imageSrc = event.target?.result;
      const cropped = await detectAndCrop(imageSrc);

      setCurrentPage({
        original: imageSrc,
        cropped: cropped,
        timestamp: new Date(),
        fromGallery: true
      });

      setMode('crop');
    };
    reader.readAsDataURL(file);
  };

  // ============ DOCUMENT DETECTION + AUTO CROP ============
  const detectAndCrop = async (imageSrc) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        // Simple edge detection: crop whitespace
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        // Find document bounds (basic algorithm)
        let minX = canvas.width, minY = canvas.height;
        let maxX = 0, maxY = 0;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          // Non-white pixel threshold
          if (r < 240 || g < 240 || b < 240) {
            const pixelIndex = i / 4;
            const x = pixelIndex % canvas.width;
            const y = Math.floor(pixelIndex / canvas.width);

            minX = Math.min(minX, x);
            maxX = Math.max(maxX, x);
            minY = Math.min(minY, y);
            maxY = Math.max(maxY, y);
          }
        }

        // Add padding
        const padding = 20;
        minX = Math.max(0, minX - padding);
        minY = Math.max(0, minY - padding);
        maxX = Math.min(canvas.width, maxX + padding);
        maxY = Math.min(canvas.height, maxY + padding);

        // Crop
        const croppedCanvas = document.createElement('canvas');
        croppedCanvas.width = Math.max(1, maxX - minX);
        croppedCanvas.height = Math.max(1, maxY - minY);
        const croppedCtx = croppedCanvas.getContext('2d');
        croppedCtx.drawImage(
          canvas,
          minX, minY, croppedCanvas.width, croppedCanvas.height,
          0, 0, croppedCanvas.width, croppedCanvas.height
        );

        resolve(croppedCanvas.toDataURL('image/jpeg', 0.95));
      };
      img.src = imageSrc;
    });
  };

  // ============ MANUAL CROP ============
  const handleCropConfirm = () => {
    if (!currentPage) return;

    setScannedPages([...scannedPages, currentPage.cropped]);
    setCurrentPage(null);
    setMode('camera');

    console.log(`✅ Page ${scannedPages.length + 1} added`);
  };

  // ============ ROTATE ============
  const handleRotate = async () => {
    if (!currentPage) return;

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.height;
      canvas.height = img.width;

      const ctx = canvas.getContext('2d');
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(Math.PI / 2);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);

      setCurrentPage({
        ...currentPage,
        cropped: canvas.toDataURL('image/jpeg', 0.95)
      });
    };
    img.src = currentPage.cropped;
  };

  // ============ DISCARD ============
  const handleDiscard = () => {
    setCurrentPage(null);
    setMode('camera');
  };

  // ============ GENERATE PDF + UPLOAD ============
  const handleGeneratePDF = async () => {
    if (scannedPages.length === 0) {
      alert('No pages scanned!');
      return;
    }

    setUploading(true);
    console.log('📄 Generating PDF...');

    try {
      const pdfDoc = await PDFDocument.create();

      for (const imageSrc of scannedPages) {
        await new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = async () => {
            try {
              const page = pdfDoc.addPage([img.width, img.height]);
              const image = await pdfDoc.embedJpg(imageSrc);
              page.drawImage(image, {
                x: 0,
                y: 0,
                width: img.width,
                height: img.height
              });
              resolve();
            } catch (err) {
              reject(err);
            }
          };
          img.onerror = (err) => reject(err);
          img.src = imageSrc;
        });
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });

      // Upload to server using the API client
      const formData = new FormData();
      formData.append('file', blob, `scan_${Date.now()}.pdf`);
      formData.append('file_name', `scan_${Date.now()}.pdf`);
      formData.append('file_type', 'Scanned Document');

      await api.uploadDocument(caseId, formData);

      alert(`✅ PDF saved successfully! (${scannedPages.length} pages)`);
      setScannedPages([]);
      onScanComplete?.();
    } catch (error) {
      console.error('PDF generation or upload error:', error);
      alert('Failed to generate or upload PDF: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  const toggleCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  return (
    <div className="document-scanner">
      {/* ===== CAMERA MODE ===== */}
      {mode === 'camera' && (
        <div className="scanner-container">
          <Camera
            ref={camera}
            facingMode={facingMode}
            aspectRatio={4 / 3}
          />

          {/* Document guide overlay */}
          <div className="guide-overlay">
            <div className="guide-box">
              <p>Position document inside this box</p>
            </div>
          </div>

          {/* Bottom controls */}
          <div className="controls-bottom">
            <button className="btn-left" onClick={toggleCamera} title="Toggle Camera">
              🔄
              <span>Camera</span>
            </button>

            <button
              className="btn-center"
              onClick={manualCapture}
              title="Click to capture"
            >
              📷
            </button>

            <label className="btn-right" title="Add from gallery">
              🖼️
              <input
                type="file"
                accept="image/*"
                onChange={handleGalleryUpload}
                style={{ display: 'none' }}
              />
            </label>
          </div>

          {/* Top Actions / Cancel */}
          <button className="btn-close" onClick={() => onScanComplete?.()}>
            ✕ Close
          </button>

          {/* Pages counter */}
          {scannedPages.length > 0 && (
            <div className="pages-counter">
              {scannedPages.length} pages
            </div>
          )}
        </div>
      )}

      {/* ===== CROP MODE ===== */}
      {mode === 'crop' && currentPage && (
        <div className="crop-container">
          <img src={currentPage.cropped} alt="Crop preview" />

          <div className="crop-controls">
            <button onClick={handleRotate} title="Rotate 90°">
              🔄 Rotate
            </button>
            <button onClick={handleCropConfirm} className="btn-confirm">
              ✅ Save Page
            </button>
            <button onClick={handleDiscard}>
              ❌ Discard
            </button>
          </div>
        </div>
      )}

      {/* ===== REVIEW MODE ===== */}
      {scannedPages.length > 0 && mode === 'camera' && (
        <div className="review-controls">
          <p>{scannedPages.length} page(s) scanned</p>
          <button
            onClick={handleGeneratePDF}
            className="btn-generate"
            disabled={uploading}
          >
            {uploading ? '⏳ Uploading...' : '✅ Save as PDF'}
          </button>
        </div>
      )}
    </div>
  );
}
