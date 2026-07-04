import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { signToken } from './utils/tokens.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function testUpload() {
  console.log('🧪 Starting Document Upload Verification...\n');

  // 1. Generate Auth Token for Admin (userId: 1)
  const token = signToken({ userId: 1 });
  console.log('🔑 Signed JWT token for Admin (userId: 1)');

  // 2. Create a dummy file to upload
  const testFilePath = path.join(__dirname, 'test-document.txt');
  fs.writeFileSync(testFilePath, 'This is a test document content for MHC.');
  console.log('📄 Created temporary local test file:', testFilePath);

  try {
    // 3. Construct FormData and upload via fetch
    const formData = new FormData();
    const blob = new Blob([fs.readFileSync(testFilePath)], { type: 'text/plain' });
    formData.append('file', blob, 'test-document.txt');
    formData.append('file_type', 'Report');

    console.log('⬆️ Sending POST request to /api/upload/case/1...');
    const response = await fetch('http://localhost:4000/api/upload/case/1', {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(`Upload API returned error: ${JSON.stringify(errData)}`);
    }

    const result = await response.json();
    console.log('✅ Upload response:', result);

    const docId = result.document.id;
    const fileUrl = result.document.file_url;
    console.log(`📁 Document created in DB with ID: ${docId}, fileUrl: ${fileUrl}`);

    // Verify file exists on local disk
    const savedFileName = fileUrl.replace('/uploads/', '');
    const savedFilePath = path.join(__dirname, 'uploads', savedFileName);
    
    if (fs.existsSync(savedFilePath)) {
      console.log('✅ File successfully persisted on disk at:', savedFilePath);
    } else {
      throw new Error(`File was NOT found on disk at: ${savedFilePath}`);
    }

    // 4. Test document deletion
    console.log('\n🗑️ Testing delete document flow...');
    const deleteResponse = await fetch(`http://localhost:4000/api/upload/${docId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!deleteResponse.ok) {
      const errData = await deleteResponse.json();
      throw new Error(`Delete API returned error: ${JSON.stringify(errData)}`);
    }

    const deleteResult = await deleteResponse.json();
    console.log('✅ Delete response:', deleteResult);

    // Verify file is deleted from local disk
    if (!fs.existsSync(savedFilePath)) {
      console.log('✅ File successfully cleaned up from disk!');
    } else {
      throw new Error(`File was NOT cleaned up from disk at: ${savedFilePath}`);
    }

    console.log('\n⭐ ALL TESTS PASSED SUCCESSFULLY! ⭐');

  } catch (err) {
    console.error('❌ Test failed:', err.message);
  } finally {
    // Cleanup temporary local test file
    if (fs.existsSync(testFilePath)) {
      fs.unlinkSync(testFilePath);
    }
  }
}

testUpload();
