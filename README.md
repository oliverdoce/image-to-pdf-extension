# Images to PDF - Chrome Extension

A lightweight Chrome extension that converts all images on a webpage into a single PDF document. Perfect for saving Google Drive PDFs, image galleries, and web pages with multiple images.

## 🌟 Features

- **One-Click Conversion**: Convert all images on any webpage to PDF with a single click
- **Progress Tracking**: Real-time progress indicator showing capture status
- **Smart Detection**: Automatically detects and processes all images on the page
- **Google Drive Support**: Works seamlessly with Google Drive PDF viewer
- **Cancellable**: Cancel the conversion process at any time
- **Privacy-Friendly**: All processing happens locally in your browser
- **No Data Collection**: No tracking, no analytics, no external servers

## 🚀 Installation

### From Source (Development)

1. **Download or Clone the Repository**
```bash
git clone https://github.com/YOUR_USERNAME/image-to-pdf-extension.git
cd image-to-pdf-extension
```

2. **Load the Extension in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right corner)
   - Click "Load unpacked"
   - Select the extension directory

3. **Start Using**
   - Navigate to any webpage with images
   - Click the extension icon in your toolbar
   - Wait for the PDF to be generated and downloaded

### From Chrome Web Store

*Coming soon!*

## 📖 How to Use

1. **Navigate to a webpage** with images you want to convert
2. **Click the extension icon** in your Chrome toolbar
3. **Wait for processing**: The extension will:
   - Scroll through the page to find all images
   - Capture each image
   - Convert them to PDF format
4. **Download**: The PDF will automatically download as `images.pdf`

### Supported Websites

- ✅ Google Drive PDF viewer
- ✅ Image galleries
- ✅ Documentation sites
- ✅ Any webpage with images

## 🛠️ Technical Details

### Technology Stack

- **Manifest Version**: 3 (latest Chrome extension standard)
- **PDF Generation**: jsPDF library
- **Language**: Vanilla JavaScript (no frameworks)
- **Permissions**: Minimal (activeTab, scripting, host_permissions)

### Project Structure

```
image-to-pdf-extension/
├── manifest.json       # Extension configuration
├── background.js       # Service worker
├── content.js          # Main conversion logic
├── popup.html          # Extension popup (optional)
├── popup.js            # Popup script (optional)
├── jsPDF.js           # PDF generation library
└── README.md          # This file
```

### How It Works

1. **Image Detection**: Scrolls through the page to load and detect all images
2. **Filtering**: Filters out small images (icons, buttons) based on size
3. **Canvas Rendering**: Draws each image to a canvas element
4. **PDF Conversion**: Converts canvas data to PDF using jsPDF
5. **Download**: Saves the final PDF to your downloads folder

## 🔒 Privacy & Security

### Privacy Commitment

- ✅ **No Data Collection**: We don't collect any user data
- ✅ **No External Servers**: All processing happens locally in your browser
- ✅ **No Tracking**: No analytics or tracking scripts
- ✅ **No Third-Party Services**: No data sent to external services

### Permissions Explained

- **activeTab**: Access to the current tab to capture images
- **scripting**: Execute scripts to process images
- **host_permissions (all_urls)**: Access any website for universal compatibility

All permissions are necessary for the extension's core functionality.

## 🐛 Known Issues & Limitations

### Current Limitations

1. **CORS Restrictions**: Some images may be blocked by Cross-Origin Resource Sharing (CORS) policies
2. **Large Pages**: Very large pages with many images may take time to process
3. **Dynamic Content**: Some dynamically loaded images may not be captured

### Troubleshooting

**Problem**: "No images found"
- **Solution**: The page may not have images, or they're loaded dynamically. Try scrolling manually first.

**Problem**: "Images may be blocked by CORS policy"
- **Solution**: Some websites prevent external access to their images. This is a browser security feature.

**Problem**: Extension not working
- **Solution**: Refresh the page and try again. Make sure the extension is enabled.

## 🚀 Development

### Building from Source

No build process required! This is a pure JavaScript extension.

### Making Changes

1. Edit the source files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Test your changes

### Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 Changelog

### Version 1.0
- Initial release
- Basic image to PDF conversion
- Progress indicator
- Google Drive support
- Cancel functionality

## 📄 License

[Add your license here - e.g., MIT License]

## 🙏 Acknowledgments

- Built with [jsPDF](https://github.com/parallax/jsPDF) for PDF generation
- Uses Chrome Extension Manifest V3

## 📧 Support

For issues, questions, or suggestions:
- Create an issue in the repository
- [Add your contact information]

## 🌐 Use Cases

Perfect for:
- 📄 Saving Google Drive PDFs for offline viewing
- 🖼️ Converting image galleries to PDF
- 📚 Archiving web content with images
- 📖 Creating PDF compilations from web pages
- 🎨 Saving artwork and design portfolios

## ⚠️ Disclaimer

This extension is provided as-is for personal use. Respect copyright and terms of service when capturing images from websites.

---

**Made with ❤️ for the Chrome community**
