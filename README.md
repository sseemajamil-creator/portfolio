# Seema Jamil — Developer Portfolio

A responsive React + Tailwind CSS portfolio with a dark navy and white design. The contact form uses EmailJS to send enquiries to **sseemajamil@gmail.com**.

## 1. Requirements

Install:
- Node.js (LTS): https://nodejs.org/
- VS Code: https://code.visualstudio.com/

## 2. Run the project

1. Extract this ZIP file.
2. Open the extracted `seema-portfolio` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL Vite prints, usually `http://localhost:5173`.

To create a production build:

```bash
npm run build
```

## 3. Enable contact-form email delivery (EmailJS)

The form UI works immediately, but real email delivery needs your own EmailJS account and configuration.

1. Create a free account at https://www.emailjs.com/.
2. In Email Services, connect the email inbox where you want to receive enquiries. Use `sseemajamil@gmail.com` as the receiving inbox if that is the intended destination.
3. Create an Email Template. Add these template variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{subject}}`
   - `{{message}}`
   - `{{to_email}}`
4. Set the template's **To Email** to `{{to_email}}` (or set the receiving address directly to `sseemajamil@gmail.com` in the EmailJS template settings).
5. Set **Reply To** to `{{reply_to}}` so you can reply to the sender.
6. Copy the Service ID, Template ID, and Public Key from EmailJS.
7. In the project root, make a copy of `.env.example` and name it `.env`.
8. Replace the example values in `.env`:

```env
VITE_EMAILJS_SERVICE_ID=your_actual_service_id
VITE_EMAILJS_TEMPLATE_ID=your_actual_template_id
VITE_EMAILJS_PUBLIC_KEY=your_actual_public_key
VITE_CONTACT_TO_EMAIL=sseemajamil@gmail.com
```

9. Stop and restart the dev server (`Ctrl+C`, then `npm run dev`) after changing `.env`.
10. Test the form using an email address you can access.

**Important:** EmailJS public keys are designed for browser use, but configure EmailJS allowed domains / security settings and rate limits. Never put an email account password, SMTP password, or private API secret in frontend code. The `.env` file is excluded from Git by default only if you add the recommended `.gitignore` below.

## 4. Add `.gitignore`

Create a `.gitignore` file in the project root:

```gitignore
node_modules
dist
.env
.env.local
.DS_Store
```

## 5. Personalise before publishing

- Check your name, college, degree, CGPA, graduation year, email and social links.
- Add your actual project screenshots and any additional project links.
- Add a resume PDF in `public/` and create a download link if you want a resume button.
- Only list skills and achievements you can confidently explain in an interview.

## 6. Publish online

You can deploy the project using Vercel or Netlify:
- Vercel: https://vercel.com/
- Netlify: https://www.netlify.com/

Connect your GitHub repository, set the build command to `npm run build`, and output directory to `dist`. Add the same `VITE_EMAILJS_*` environment variables in the hosting platform's project settings, then redeploy.

## Notes

- This starter uses Vite, React 18, Tailwind CSS 3, Lucide React and EmailJS.
- No email is sent until you configure EmailJS with your own account.
- The portfolio currently uses an initials-based visual instead of a profile photograph. You can replace it with your own image later.
