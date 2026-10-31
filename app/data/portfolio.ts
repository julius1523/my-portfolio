import type { ButtonProps, TimelineItem } from '@nuxt/ui'

export interface Project {
  category: 'Web Development' | 'UI/UX Design' | 'Technical Documentation' | 'Multimedia Production'
  title: string
  description: string
  image: string
  to: string
  stack: string[]
}

export interface TechStack {
  category: 'All' | 'Core' | 'Libraries' | 'Databases' | 'Tools' | 'Cloud' | 'Learning'
  name: string
  icon: string
}

export const portfolio = {
  home: {
    title: `Hi, I am Julius,\nWeb Developer`,
    description: `I enjoy turning complex ideas into something that feel simple and easy to use.\nBased in Cavite, Philippines, I build with curiosity, creativity, and care.`,
    avatar: { src: '/images/Julius.webp', alt: 'Julius Dolana' },
    availability: { show: true, label: 'Open to work' },
    links: [
      {
        label: 'Hire Me',
        to: 'https://www.facebook.com/JuliusDolana',
        trailingIcon: 'i-lucide-arrow-up-right',
        ui: {
          trailingIcon:
            'size-5 transition-all duration-300 lg:w-0 lg:opacity-0 lg:group-hover:w-5 lg:group-hover:opacity-100'
        },
        class: 'group w-full sm:w-44 justify-center rounded-full py-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white dark:from-primary-400 dark:to-primary-600 hover:brightness-110 hover:shadow-lg transition duration-300'
      },
      {
        label: 'Download Resume',
        to: '/files/Julius_Dolana_Resume.pdf',
        download: 'Julius_Dolana_Resume.pdf',
        external: true,
        color: 'primary',
        variant: 'outline',
        class: 'w-full sm:w-44 justify-center rounded-full py-3 border-1'
      }
    ] satisfies ButtonProps[]
  },

  about: {
    title: 'About Me',
    description: `I'm a frontend-focused web developer with over two years of experience building applications with Vue.js and Laravel.\nMy work includes government service platforms that help citizens request documents, pay property taxes, and share feedback online.\nI draw inspiration from established layouts and UI patterns, adapting them into my own designs.`,
    sections: {
      experience: '01 — Relevant Experience',
      techStack: '02 — Tech Stack & Tools',
      education: '03 — Education',
      randomFacts: '04 — Random Facts'
    },
    experience: [
      {
        date: 'Feb 2025 - Feb 2026',
        title: 'Programmer\n(Hyperion Core OPC)',
        description: 'Developed and maintained web applications, improved interfaces, and refined development workflows.',
        icon: 'i-lucide-code'
      },
      {
        date: 'Dec 2024 - Feb 2025',
        title: 'Junior Programmer\n(Uplink Integrated Solutions Inc.)',
        description: 'Launched and maintained web applications with a focus on usability and responsive design.',
        icon: 'i-lucide-code'
      },
      {
        date: 'Jun 2023 - Dec 2024',
        title: 'System Support\n(Uplink Integrated Solutions Inc.)',
        description: 'Supported users and resolved system issues while developing applications to simplify daily operations.',
        icon: 'i-lucide-headset'
      },
      {
        date: 'Mar 2022 - Jun 2022',
        title: 'Intern\n(Herbie\'s Catering & Events)',
        description: 'Redesigned the company\'s WordPress website independently to improve its layout and product presentation.',
        icon: 'i-lucide-sprout'
      }
    ] satisfies TimelineItem[],
    techFilter: [
      { label: 'Core', value: 'Core' },
      { label: 'Libraries', value: 'Libraries' },
      { label: 'Databases', value: 'Databases' },
      { label: 'Tools', value: 'Tools' },
      { label: 'Cloud', value: 'Cloud' },
      { label: 'Learning', value: 'Learning' }
    ],

    techStacks: [
      { category: 'Core', name: 'Vue.js', icon: 'i-logos-vue' },
      { category: 'Core', name: 'Vuetify', icon: 'i-logos-vuetifyjs' },
      { category: 'Core', name: 'JavaScript', icon: 'i-logos-javascript' },
      { category: 'Core', name: 'HTML5', icon: 'i-thesvg-color:html5' },
      { category: 'Core', name: 'CSS3', icon: 'i-thesvg-color:css3' },
      { category: 'Core', name: 'Laravel', icon: 'i-logos-laravel' },
      { category: 'Core', name: 'PHP', icon: 'i-logos-php' },

      { category: 'Libraries', name: 'Axios', icon: 'i-thesvg-color:axios' },
      { category: 'Libraries', name: 'CodeIgniter', icon: 'i-logos-codeigniter-icon' },
      { category: 'Libraries', name: 'Pinia', icon: 'i-logos-pinia' },
      { category: 'Libraries', name: 'Bootstrap', icon: 'i-logos-bootstrap' },
      { category: 'Libraries', name: 'jQuery', icon: 'i-devicon-jquery' },

      { category: 'Databases', name: 'MySQL', icon: 'i-logos-mysql-icon' },
      { category: 'Databases', name: 'PostgreSQL', icon: 'i-logos-postgresql' },

      { category: 'Tools', name: 'VS Code', icon: 'i-thesvg-color:visual-studio-code' },
      { category: 'Tools', name: 'ChatGPT', icon: 'i-thesvg-color:openai-chatgpt' },
      { category: 'Tools', name: 'Claude', icon: 'i-logos-claude-icon' },
      { category: 'Tools', name: 'GitHub', icon: 'i-simple-icons-github' },
      { category: 'Tools', name: 'Node.js', icon: 'i-logos-nodejs-icon-alt' },
      { category: 'Tools', name: 'Vite', icon: 'i-logos-vitejs' },
      { category: 'Tools', name: 'NaviCat', icon: 'i-catppuccin-database' },
      { category: 'Tools', name: 'cPanel', icon: 'i-logos-cpanel' },

      { category: 'Cloud', name: 'Render', icon: 'i-thesvg-color:render' },
      { category: 'Cloud', name: 'Vercel', icon: 'i-logos-vercel-icon' },
      { category: 'Cloud', name: 'Neon', icon: 'i-logos-neon-icon' },
      { category: 'Cloud', name: 'Cloudflare R2', icon: 'i-logos-cloudflare-icon' },

      { category: 'Learning', name: 'Nuxt', icon: 'i-logos-nuxt-icon' },
      { category: 'Learning', name: 'Tailwind CSS', icon: 'i-logos-tailwindcss-icon' },
      { category: 'Learning', name: 'UnoCSS', icon: 'i-logos-unocss' },
      { category: 'Learning', name: 'TypeScript', icon: 'i-logos-typescript-icon' },
      { category: 'Learning', name: 'Figma', icon: 'i-logos-figma' }
    ] satisfies TechStack[],
    education: [
      {
        title: 'Bachelor of Science in Information Technology',
        institution: 'Cavite State University - Carmona Campus',
        description: 'Graduated with GWA of 1.58 (1.0 highest; 5.0 lowest)'
      },
      {
        title: 'General Academics Strand',
        institution: 'Angelo L. Loyola Senior High School',
        description: 'Graduated with Honors and recipient of "Makabansa" Award'
      }
    ],
    randomFacts: [
      { icon: 'i-lucide-gamepad-2', description: 'I had 14,256 MMR\nin DotA 2' },
      { icon: 'i-lucide-sparkles', description: 'I am a\nperfectionist' },
      { icon: 'i-lucide-paw-print', description: 'I love cats\nand dogs' },
      { icon: 'i-lucide-eighth-notes', description: 'I love listening\nto pop music' },
      { icon: 'i-lucide-utensils', description: 'I am a\npicky eater' }
    ]
  },

  projects: {
    title: 'Projects',
    description: `A collection of web applications, UI/UX prototypes, technical documentation, and multimedia projects.\nMy work focuses on building accessible digital services, improving user experiences, and creating clear, user-friendly content.`,
    items: [
      {
        category: 'Web Development',
        title: 'Real Property Tax Online Payment Services',
        description: 'Developed and enhanced a web application that allows citizens to request statements of account and pay real property taxes online, reducing the need for in-person transactions.',
        image: '/images/RPTOPS.webp',
        to: 'https://rptops.egovcarmona.ph/index',
        stack: ['Laravel', 'Vue', 'Vuetify', 'MySQL']
      },
      {
        category: 'Web Development',
        title: 'Feedback Mechanism',
        description: 'Developed and redesigned a web application that enables citizens to submit service feedback and employee ratings, with an admin panel for centralized feedback management.',
        image: '/images/Feedback.webp',
        to: 'https://feedback.egovcarmona.ph/index',
        stack: ['Laravel', 'Vue', 'Vuetify', 'MySQL']
      },
      {
        category: 'Web Development',
        title: 'Citizen\'s Charter',
        description: 'Developed a single-page application that allows citizens to browse 320+ government services across 26 offices, with an admin interface for managing service information.',
        image: '/images/Charter.webp',
        to: 'https://citizencharter.egovcarmona.ph/',
        stack: ['Laravel', 'Vue', 'Vuetify', 'MySQL']
      },
      {
        category: 'Web Development',
        title: 'Muntinlupa Public Wi-Fi Captive Portal',
        description: 'Rebuilt an outdated WordPress captive portal using Laravel and Bootstrap, providing a mobile-friendly login interface for citizens accessing Muntinlupa City’s public Wi-Fi service.',
        image: '/images/Wi-Fi.webp',
        to: '/files/OCR.pdf',
        stack: ['Laravel', 'Bootstrap']
      },
      {
        category: 'UI/UX Design',
        title: 'Optical Character Recognition Mobile App Prototype',
        description: 'Designed an interactive Figma prototype demonstrating the user flows and interface of a mobile app for capturing or uploading images and extracting text through OCR.',
        image: '/images/OCR.webp',
        to: 'https://www.figma.com/proto/nlt80mynZCxv0901T9eW8D/OCR--Revamped-?node-id=6-57&t=GiNRoszD1nomrrA9-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1',
        stack: ['Figma']
      },
      {
        category: 'Technical Documentation',
        title: 'RPTOPS User\'s Manual',
        description: 'Created a step-by-step user manual explaining how citizens can request statements of account, view tax details, and complete real property tax payments online.',
        image: '/images/RPTOPS_Users_Manual.webp',
        to: '/files/RPTOPS_Users_Manual.pdf',
        stack: ['Photoshop']
      },
      {
        category: 'Technical Documentation',
        title: 'Feedback Mechanism User\'s Manual',
        description: 'Created a user manual covering citizen feedback submissions and administrative tasks, including managing feedback records, departments, employees, and service ratings.',
        image: '/images/Feedback_Users_Manual.webp',
        to: '/files/Feedback_Users_Manual.pdf',
        stack: ['Photoshop']
      },
      {
        category: 'Technical Documentation',
        title: 'Citizen\'s Charter User\'s Manual',
        description: 'Created a user manual guiding citizens through browsing government services and administrators through managing service details and information.',
        image: '/images/Charter_Users_Manual.webp',
        to: '/files/Charter_Users_Manual.pdf',
        stack: ['Photoshop']
      },
      {
        category: 'Technical Documentation',
        title: 'EBOSS Online User\'s Manual',
        description: 'Created a step-by-step user manual to help business owners navigate the online business permitting system, including permit applications, renewals, and account management.',
        image: '/images/EBOSS_Online_Users_Manual.webp',
        to: '/files/EBOSS_Online_Users_Manual.pdf',
        stack: ['Photoshop']
      },
      {
        category: 'Technical Documentation',
        title: 'EBOSS Tri-Fold',
        description: 'Designed an informational tri-fold brochure summarizing the online business permit application and renewal processes, requirements, and essential steps for business owners.',
        image: '/images/EBOSS_Trifold.webp',
        to: '/files/EBOSS_Trifold.pdf',
        stack: ['Photoshop']
      },
      {
        category: 'Technical Documentation',
        title: 'RPT Collection User\'s Manual',
        description: 'Created a user manual documenting administrative workflows for managing real property tax collections, processing payments, and maintaining collection records.',
        image: '/images/RPT_Collection_Users_Manual.webp',
        to: '/files/RPT_Collection_Users_Manual.pdf',
        stack: ['Canva', 'Photoshop']
      },
      {
        category: 'Multimedia Production',
        title: 'Audio Visual Presentation',
        description: 'Produced an audiovisual presentation highlighting the features, capabilities, and purpose of the City of Carmona’s Emergency Response System.',
        image: '/images/AVP.webp',
        to: 'https://drive.google.com/file/d/14Fxqkbm4wNeh94Ni4ht0SKaF0VehTdsi/view',
        stack: ['CapCut']
      }
    ] satisfies Project[],
    projectFilter: [
      { label: 'All Projects', value: 'All Projects' },
      { label: 'Web Development', value: 'Web Development' },
      { label: 'UI/UX Design', value: 'UI/UX Design' },
      { label: 'Technical Documentation', value: 'Technical Documentation' },
      { label: 'Multimedia Production', value: 'Multimedia Production' }
    ]
  },

  contact: {
    title: 'Contact',
    description: `Have a project in mind or a role you think I'd be a good fit for? I'd love to hear from you.\nSend me a message, and let's talk about how we can work together.`,
    email: { label: 'iCloud Mail', icon: 'i-thesvg:icloud', email: 'juliusdolana@icloud.com' },
    socials: [
      {
        label: 'LinkedIn',
        icon: 'i-bxl-linkedin-square',
        link: 'https://www.linkedin.com/in/juliusdolana13/'
      },
      {
        label: 'Facebook',
        icon: 'i-bxl-facebook-circle',
        link: 'https://www.facebook.com/JuliusDolana/'
      },
      {
        label: 'Instagram',
        icon: 'i-bxl-instagram-alt',
        link: 'https://www.instagram.com/juliussss1998/'
      }
    ]
  }
}
