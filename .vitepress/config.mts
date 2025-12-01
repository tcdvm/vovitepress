import { defineConfig } from 'vitepress'
import taskLists from 'markdown-it-task-lists'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "notes",
  
  title: "VetOphtho.org",
  description: "Veterinary Ophthalmology Notes",

  markdown:{
    typographer: true,
    config(md) {
      md.use(taskLists, {
        // optional: makes checkboxes non-clickable (good for static notes)
        enabled: true
      })    
    }
  },

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' },
//      { text: 'Small Animal', link: '/small-animal' }
    ],

    sidebar: [
      {
        text: 'Small Animal',
        items: [
          { text: 'Cornea', link: '/small-animal/cornea/' },
          { text: 'Markdown Examples', link: '/markdown-examples' },
          { text: 'Runtime API Examples', link: '/api-examples' },
          { text: 'Anterior uvea', link: '/small-animal/anterior-uvea/' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ],

    footer: {
      copyright: 'Copyright © 2018-present Thomas Chen, University of Tennessee, Knoxville</a>'
    }    
  }
})
