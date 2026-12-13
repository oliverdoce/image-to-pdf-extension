(function () {
  // Create progress overlay
  function createProgressOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'pdf-capture-overlay';
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      z-index: 999999;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: white;
      font-family: Arial, sans-serif;
    `;
    
    overlay.innerHTML = `
      <div style="text-align: center; padding: 40px; background: rgba(255,255,255,0.1); border-radius: 10px;">
        <h2 style="margin: 0 0 20px 0; font-size: 24px;">📄 Capturing PDF Pages</h2>
        <div id="progress-text" style="font-size: 18px; margin-bottom: 10px;">Initializing...</div>
        <div id="progress-bar-container" style="width: 400px; height: 30px; background: rgba(255,255,255,0.2); border-radius: 15px; overflow: hidden; margin: 20px 0;">
          <div id="progress-bar" style="width: 0%; height: 100%; background: linear-gradient(90deg, #4CAF50, #8BC34A); transition: width 0.3s;"></div>
        </div>
        <div id="page-count" style="font-size: 14px; opacity: 0.8;">0 pages captured</div>
        <button id="cancel-capture" style="margin-top: 20px; padding: 10px 20px; background: #f44336; border: none; border-radius: 5px; color: white; cursor: pointer; font-size: 14px;">Cancel</button>
      </div>
    `;
    
    document.body.appendChild(overlay);
    return overlay;
  }
  
  function updateProgress(text, pagesCaptured, totalPages) {
    const progressText = document.getElementById('progress-text');
    const progressBar = document.getElementById('progress-bar');
    const pageCount = document.getElementById('page-count');
    
    if (progressText) progressText.textContent = text;
    if (pageCount) pageCount.textContent = `${pagesCaptured} pages captured`;
    if (progressBar && totalPages > 0) {
      const percentage = (pagesCaptured / totalPages) * 100;
      progressBar.style.width = percentage + '%';
    }
  }
  
  function removeProgressOverlay() {
    const overlay = document.getElementById('pdf-capture-overlay');
    if (overlay) overlay.remove();
  }

  async function capturePDFPages() {
    let cancelled = false;
    const overlay = createProgressOverlay();
    
    // Add cancel button handler
    document.getElementById('cancel-capture').addEventListener('click', () => {
      cancelled = true;
      removeProgressOverlay();
      alert('PDF capture cancelled.');
    });

    try {
      // Wait for jsPDF to initialize
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Check if jsPDF is available
      if (typeof window.jspdf === 'undefined' && typeof window.jsPDF === 'undefined') {
        alert('jsPDF library not loaded. Please refresh and try again.');
        removeProgressOverlay();
        return;
      }

      const jsPDF = window.jspdf?.jsPDF || window.jsPDF?.jsPDF || window.jsPDF;
      
      if (!jsPDF) {
        alert('jsPDF constructor not found. Please refresh and try again.');
        removeProgressOverlay();
        return;
      }

      updateProgress('Detecting PDF viewer...', 0, 0);

      // Detect if we're in Google Drive PDF viewer
      const isGoogleDrive = window.location.hostname.includes('drive.google.com');
      
      // Find the scrollable container
      let scrollContainer = null;
      if (isGoogleDrive) {
        // Google Drive uses an iframe for PDF viewing
        scrollContainer = document.querySelector('[role="main"]') || 
                         document.querySelector('.ndfHFb-c4YZDc-Wrql6b') ||
                         document.documentElement;
      } else {
        scrollContainer = document.documentElement;
      }

      updateProgress('Scrolling to top...', 0, 0);
      
      // Scroll to top first
      scrollContainer.scrollTop = 0;
      window.scrollTo(0, 0);
      await new Promise(resolve => setTimeout(resolve, 1000));

      updateProgress('Scanning for pages...', 0, 0);

      // Collect all images over time by scrolling
      const capturedPages = new Map(); // Use Map to avoid duplicates
      let lastImageCount = 0;
      let stableCount = 0;
      let scrollPosition = 0;
      const scrollStep = 800; // Pixels to scroll each time
      const maxScrollAttempts = 500; // Prevent infinite loops
      let scrollAttempts = 0;

      // First pass: scroll through entire document to load all images
      while (scrollAttempts < maxScrollAttempts && !cancelled) {
        // Get current images
        const currentImages = Array.from(document.querySelectorAll('img'));
        const validImages = currentImages.filter(img => {
          const w = img.naturalWidth || img.width;
          const h = img.naturalHeight || img.height;
          return w >= 100 && h >= 100; // Filter out small icons
        });

        // Add new images to our collection
        validImages.forEach(img => {
          const src = img.src || img.currentSrc;
          if (src && !capturedPages.has(src)) {
            capturedPages.set(src, img);
          }
        });

        const currentCount = capturedPages.size;
        updateProgress(`Scrolling... (${currentCount} pages found)`, currentCount, currentCount);

        // Check if we've found new images
        if (currentCount === lastImageCount) {
          stableCount++;
          if (stableCount >= 5) {
            // No new images found after 5 scroll attempts, we're done
            break;
          }
        } else {
          stableCount = 0;
          lastImageCount = currentCount;
        }

        // Scroll down
        scrollPosition += scrollStep;
        scrollContainer.scrollTop = scrollPosition;
        window.scrollTo(0, scrollPosition);
        
        // Wait for images to load
        await new Promise(resolve => setTimeout(resolve, 300));
        scrollAttempts++;
      }

      if (cancelled) return;

      const totalPages = capturedPages.size;
      
      if (totalPages === 0) {
        alert('No images found. This page may not be supported.');
        removeProgressOverlay();
        return;
      }

      updateProgress('Creating PDF...', 0, totalPages);

      // Scroll back to top
      scrollContainer.scrollTop = 0;
      window.scrollTo(0, 0);
      await new Promise(resolve => setTimeout(resolve, 500));

      // Create PDF
      const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      let processedCount = 0;
      let first = true;

      // Process each captured image
      const imagesToProcess = Array.from(capturedPages.values());
      
      for (let i = 0; i < imagesToProcess.length; i++) {
        if (cancelled) break;
        
        const img = imagesToProcess[i];
        
        updateProgress(`Processing page ${i + 1} of ${totalPages}...`, i, totalPages);

        try {
          // Create canvas
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');

          const w = img.naturalWidth || img.width;
          const h = img.naturalHeight || img.height;
          
          if (!w || !h) continue;

          canvas.width = w;
          canvas.height = h;
          
          // Draw image to canvas
          ctx.drawImage(img, 0, 0, w, h);
          
          // Convert to data URL
          const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
          
          // Calculate dimensions
          const pxToMm = px => px * 25.4 / 96;
          const imgWidthMm = pxToMm(w);
          const imgHeightMm = pxToMm(h);

          let drawW = imgWidthMm;
          let drawH = imgHeightMm;
          
          if (drawW > pageWidth) {
            const scale = pageWidth / drawW;
            drawW = drawW * scale;
            drawH = drawH * scale;
          }
          if (drawH > pageHeight) {
            const scale = pageHeight / drawH;
            drawW = drawW * scale;
            drawH = drawH * scale;
          }

          // Center on page
          const x = (pageWidth - drawW) / 2;
          const y = (pageHeight - drawH) / 2;

          if (!first) pdf.addPage();
          first = false;

          // Add image to PDF
          try {
            pdf.addImage(dataUrl, 'JPEG', x, y, drawW, drawH);
          } catch (e) {
            pdf.addImage(dataUrl, 'PNG', x, y, drawW, drawH);
          }
          
          processedCount++;
          
        } catch (error) {
          console.warn('Skipped image due to error:', error);
          continue;
        }
      }

      if (cancelled) {
        removeProgressOverlay();
        return;
      }

      if (processedCount === 0) {
        alert('No images could be processed. Images may be blocked by CORS policy.');
        removeProgressOverlay();
        return;
      }

      updateProgress('Saving PDF...', processedCount, totalPages);
      
      // Save PDF
      pdf.save('images.pdf');
      
      removeProgressOverlay();
      
      // Show success message
      setTimeout(() => {
        alert(`✅ Success! Captured ${processedCount} pages and saved to images.pdf`);
      }, 100);

    } catch (err) {
      console.error('Failed to generate PDF:', err);
      removeProgressOverlay();
      alert('Error generating PDF. See console for details.');
    }
  }

  // Start the capture process
  capturePDFPages();
})();
