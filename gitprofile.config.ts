// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'Rayan-Rusty', // Your GitHub org/user name. (This is the only required config)
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  base: '/',
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: 'Github Projects',
      mode: 'automatic', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'stars', // Sort projects by 'stars' or 'updated'
        limit: 8, // How many projects to display.
        exclude: {
          forks: false, // Forked projects will not be displayed if set to true.
          projects: [], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: ['arifszn/gitprofile', 'arifszn/pandora'], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: 'My Projects',
      // To hide the `External Projects` section, keep it empty.
       projects: [
    {
      title: 'Mental Construct',
      description:
        'A fast-paced skating platformer for Windows, made in Unity by a team. I worked on programming and physics.',
      imageUrl:
        'https://img.itch.zone/aW1nLzM0MTgzMjQyLnBuZw==/original/x0uXcH.png',
      link: 'https://rusty-exists.itch.io/mental-construct',
    },
    {
      title: 'DragonFold',
      description:
        'A local co-op hack and slash with cardboard dragons, made by a team. I was the main developer.',
      imageUrl:
        'https://img.itch.zone/aW1nLzI3NDU3MTA4LnBuZw==/original/EHZaAU.png',
      link: 'https://aquasit.itch.io/dragonfold',
    },
    {
      title: 'Marching Cubes',
      description: 'My implementation of the Marching Cubes algorithm.',
    imageUrl:
    'https://raw.githubusercontent.com/Rayan-Rusty/MarchingCubes/master/Resources/GifMap.gif',
      link: 'https://github.com/Rayan-Rusty/MarchingCubes',
    },
  ],
    },
  },
  seo: { title: 'Portfolio of Rayan', description: 'Game development student at Digital Arts and Entertainment, working with C++, C#.', imageURL: '' },
  social: {
    linkedin: 'rayan-sayah-968505400',
    dev: 'Rusty',
    stackoverflow: '32556376/rusty',
    discord: 'perfectly_Rusty',
    email: 'rayan.sayah13@gmail.com',
    website: 'https://rusty-exists.itch.io',
  },
  resume: {
    fileUrl:
      'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    'C#',
    'C++',
    'MySQL',
  ],
  educations: [
    {
      institution: 'Digital Arts And Enterntainment',
      degree: 'Game Development',
      from: '2024',
      to: 'currently still studying',
    }
  ],
  // Display articles from your medium or dev account. (Optional)
// this is still the author's blog
blog: { source: 'dev', username: '', limit: 2 },
  googleAnalytics: {
    id: '', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'lofi',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: false,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: true,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'caramellatte',
      'abyss',
      'silk',
      'procyon',
    ],
  },

  // Optional Footer. Supports plain text or HTML.
  footer: `Made with <a 
      class="text-primary" href="https://github.com/arifszn/gitprofile"
      target="_blank"
      rel="noreferrer"
    >GitProfile</a> and ❤️`,

  enablePWA: true,
};

export default CONFIG;
