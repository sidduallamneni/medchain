# Med Chain 🏥

A modern healthcare management web application for patient and nurse login, record tracking, and medical history management.

## Features

- 👤 **Patient Portal** - Secure patient login and medical record access
- 👩‍⚕️ **Nurse Dashboard** - Nurse login for managing patient information
- 📋 **Medical History** - Track and view patient medical records
- 🔐 **Role-Based Access** - Separate login flows for patients and healthcare providers
- 🎨 **Modern UI** - Clean, responsive interface with dark theme

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Deployment:** Vercel
- **Storage:** Browser LocalStorage

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Git (for version control)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd medchain
```

2. Open in browser:
   - Simply open `index.html` in your web browser, or
   - Deploy to Vercel (see Deployment section)

## Usage

### Patient Login
- Click "Patient Login" button
- Enter credentials (default: username: `patient`, password: `1234`)
- Access your medical records and history

### Nurse Login
- Click "Nurse Login" button
- Enter credentials (default: username: `nurse`, password: `nurse123`)
- Manage patient information and records

## Project Structure

```
medchain/
├── index.html           # Main login page
├── patient.html         # Patient dashboard
├── patient-history.html # Patient medical history
├── nurse.html           # Nurse dashboard
├── nurse-history.html   # Nurse records view
├── script.js            # Core application logic
├── style.css            # Application styling
├── vercel.json          # Vercel configuration
├── README.md            # This file
└── LICENSE              # MIT License
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. Visit [Vercel](https://vercel.com) and sign up
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically deploy your site
6. Your app will be live at `https://yourusername-medchain.vercel.app`

### Deploy Manually

```bash
npm install -g vercel
vercel
```

## Environment Variables

For production deployments, create a `.env` file (not included in git):

```
VITE_API_URL=your_api_url_here
VITE_DB_HOST=your_database_host
```

**Note:** Keep sensitive information in `.env` files which are listed in `.gitignore`

## Security Notes

⚠️ **Important:** The default credentials in this demo are for testing only. In production:
- Implement proper authentication backend
- Use secure password hashing
- Never hardcode credentials in frontend code
- Implement token-based authentication (JWT)
- Use HTTPS for all communications
- Implement proper authorization checks

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the development team.

## Changelog

### Version 1.0.0
- Initial release
- Patient and Nurse login system
- Medical history tracking
- Static site deployment

---

**Made with ❤️ for healthcare management**
