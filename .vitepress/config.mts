import { defineConfig } from 'vitepress'
import taskLists from 'markdown-it-task-lists'
import smartArrows from 'markdown-it-smartarrows'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "notes",
  // leftovers from older versions of the site, kept for reference only
  srcExclude: ["summary.md", "small-animal/**"],

  title: "VetOphtho.org",
  description: "Veterinary Ophthalmology Notes",

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-C9H50HEG1L' }],
    ['script', {}, `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-C9H50HEG1L');
    `]
  ],

  lastUpdated: true,

  markdown:{
    typographer: true,
    config(md) {
      // md.use(taskLists, {
      //   // optional: makes checkboxes non-clickable (good for static notes)
      //   enabled: true
      // })
      md.use(smartArrows)
      // footnotes are built into vitepress; this just adds a heading above them
      md.renderer.rules.footnote_block_open = () =>
        '<h4 class="mt-3">References/Footnotes</h4>\n' +
        '<section class="footnotes">\n' +
        '<ol class="footnotes-list">\n'
    }
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    outline: [2, 3],

    search: {
      provider: 'algolia',
      options: {
        // search-only key: safe to publish, it can only query the index
        appId: 'YFN6AW2VTF',
        apiKey: 'b75f54db27218b5405aebd558244d6ac',
        indexName: 'vetophtho'
      }
    },

    nav: [
      { text: 'Home', link: '/' },
      { text: 'UT Ophthalmology', link: 'https://vetmed.tennessee.edu/vmc/smallanimalhospital/ophthalmology/' },
      { text: 'Find an Ophthalmologist', link: 'https://www.dacvo.org/ophthalmologist-search' },
    ],

    sidebar: [
      {
        text: 'Clinical Guides and Tools',
        base: '/clinical/',
        collapsed: false,
        items: [
          { text: 'Medication List Generator', link: 'https://drugs.vetophtho.org' },
          { text: 'Ophtho Medication Grid', link: 'https://medgrid.vetophtho.org' },
          { text: 'Ophthalmic Surgery', link: 'surgery/surgical_techniques' },
          { text: 'The Red Eye', link: '/theredeye/theredeye' },
        ]
      },
      {
        text: 'The Fundamentals',
        collapsed: false,
        base: '/fundamentals/',
        items: [
          { text: 'The Ophthalmic Exam', link: '/ophthoexam/ophtho_exam' },
          { text: 'Anatomy & Physiology ', link: 'anatomy_physiology' },
          { text: 'Pharmacology', link: '/pharmacology/ocular-pharm' },
        ]
      },
      {
        text: 'Canine Ophthalmology',
        collapsed: false,
        base: '/canine/',
        items: [
          { text: 'Cornea', link: 'cornea/cornea' },
          { text: 'Conjunctiva & Nictitans', link: '/conjunctiva/conjunctiva' },
          { text: 'Eyelids', link: '/eyelids/eyelids' },
          { text: 'Nasolacrimal System', link: '/nasolacrimal/nasolacrimal' },
          { text: 'Keratoconjunctivitis Sicca', link: '/kcs/kcs' },
          { text: 'Anterior Uvea', link: '/anterioruvea/anterioruvea' },
          { text: 'Glaucoma', link: '/glaucoma/glaucoma' },
          { text: 'Lens and Vitreous', link: '/lensvitreous/lens_and_vitreous' },
          { text: 'Retina and Optic Nerve', link: '/retinaopticnerve/retina_and_optic_nerve' },
          { text: 'Neuro-ophthalmology', link: '/neuroophthalmology/neuroophthalmology' },
          { text: 'Orbit', link: '/orbit/orbit' }
        ]
      },
      {
        text: 'Special Species Ophthalmology',
        base: '/specialspecies/',
        collapsed: true,
        items: [
          { text: 'Feline Ophthalmology', link: '/feline/feline' },
          { text: 'Equine and Food Animal Ophthalmology', link: '/equinefoodanimal/equine_and_food_animal' }
        ]
      },
      // {
      //   text: 'UT Clinics Stuff',
      //   collapsed: true,
      //   items: [
      //     { text: 'Client Handouts', link: '/clinics/client_handouts' },
      //     { text: 'Post-op Cataract Surgery Orders', link: '/clinics/phaco-orders' },
      //     { text: 'Compounding Pharmacies', link: '/clinics/compounding_pharmacies' },
      //     { text: 'Ophthalmic Exam Review', link: '/clinics/ophthalmicexam' }
      //   ]
      // },
      {
        text: 'Art Corner',
        collapsed: true,
        items: [
          { text: 'Poetry', link: '/artcorner/poetry' },
          { text: 'Memes', link: '/artcorner/memes' }
        ]
      }
    ],

    // socialLinks: [
      // { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    // ],

    footer: {
      copyright: 'Copyright © 2018-present Thomas Chen, University of Tennessee, Knoxville</a>'
    }    
  }
})
