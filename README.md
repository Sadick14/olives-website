This is the **Olives Luxury Event Catering** website - a modern, professional catering portal built with Next.js, React, TypeScript, and Tailwind CSS.

## 🍃 Features

✨ **Fully Implemented Features:**
- ✅ Responsive mobile-first design
- ✅ Smooth navigation with scroll anchors
- ✅ Interactive menu with tabs
- ✅ Professional gallery with lightbox
- ✅ Functional contact form with email integration
- ✅ **📧 Automatic email responses to customers and business**
- ✅ Newsletter subscription
- ✅ Mobile hamburger menu
- ✅ Form validation and error handling
- ✅ Social media links (using professional React Icons)
- ✅ Testimonials with 5-star ratings
- ✅ Multiple service packages
- ✅ Animated hover effects
- ✅ Real-time loading states and feedback

## Getting Started

Run the development server:

```bash
npm run dev
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 📁 Project Structure

```
app/
├── components/          # All React components
│   ├── Header.tsx      # Navigation with mobile menu
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Services.tsx    # Services grid
│   ├── Menu.tsx        # Interactive menu
│   ├── Gallery.tsx     # Image gallery with lightbox
│   ├── Pricing.tsx     # Price calculator
│   ├── WhyChooseUs.tsx # Differentiators
│   ├── Testimonials.tsx # Reviews
│   ├── Contact.tsx     # Contact form
│   └── Footer.tsx      # Footer
├── lib/
│   └── menuData.ts     # Menu and testimonial data
├── layout.tsx          # Root layout
├── page.tsx            # Homepage
└── globals.css         # Global styles
```

## 🛠 Tech Stack

- **Next.js** 15+ - React framework
- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Unsplash** - Image service

## 📲 Responsive Design

- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

## 🚀 Build & Deploy

```bash
npm run build
npm start
```

Deploy to [Vercel](https://vercel.com), Netlify, or any Node.js hosting.

## 📧 Email Configuration (Contact Form)

The contact form automatically sends confirmation emails to both the customer and your business email.

### Setup Instructions:

1. **Get a Free SendGrid API Key**:
   - Visit [SendGrid Signup](https://sendgrid.com/signup)
   - Create a free account (100 emails/day limit)
   - Go to Settings → API Keys → Create API Key
   - Copy your API key

2. **Configure Environment Variables**:
   - Duplicate `.env.local.example` to `.env.local`
   - Add your SendGrid API key:
     ```
     SENDGRID_API_KEY=your_sendgrid_api_key_here
     BUSINESS_EMAIL=info@olivescatering.com
     ```

3. **How It Works**:
   - Customer fills out the contact form
   - **Email 1**: Confirmation sent to customer's email
   - **Email 2**: Inquiry details sent to your business email
   - Both include relevant event information

4. **Testing** (Without SendGrid):
   - The form works in demo mode without an API key
   - Shows success message but won't actually send emails
   - Users can still see the form is functional

5. **Production Deployment**:
   - Add `SENDGRID_API_KEY` to your hosting platform's environment variables
   - Never commit `.env.local` to git (already in .gitignore)
   - Form will automatically send real emails in production

### API Route

- Route: `/api/contact`
- Method: POST
- Handles all email sending logic
- Includes error handling and validation

## ✅ Implemented Functionality

- Mobile hamburger navigation menu
- Smooth scroll to sections
- Form validation and submission
- Price calculator with guest count slider
- Gallery lightbox with image navigation
- Newsletter email subscription
- Interactive menu tabs
- Loading states and success feedback
- Contact information cards
- Social media links
- Real placeholder images from Unsplash

## 📊 Built With

- Next.js 15+ for SSR and fast performance
- React for component-based UI
- TypeScript for type safety
- Tailwind CSS for responsive styling
- Unsplash for professional placeholder images

## 🎨 Design

- **Color Scheme**: Amber/Gold for luxury branding
- **Typography**: Clean, modern sans-serif fonts
- **Responsive**: Mobile-first design approach
- **Animations**: Smooth transitions and hover effects

## 📝 License

Open source and available for use.

---

**Contact**
- Email: info@olivescatering.com
- Phone: +233 (0) 123 456 789
- Location: Accra, Ghana

Olives Luxury Event Catering - *Serving quality, taste, and elegance—one event at a time.*
