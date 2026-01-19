module.exports = {
  theme: {
    extend: {
      fontFamily: {
        heading: ['"IBM Plex Sans Arabic"', 'sans-serif'],
        body: ['"Almaraii"', 'sans-serif'],
      },
      colors: {
        wakf: {
          blue: '#1a4f9c',    // Derived from Logo Blue
          green: '#78c045',   // Derived from Logo Green
          gold: '#fdb913',    // Derived from Logo Gold/Yellow
          dark: '#0f294a',
          light: '#f8fafc',
        }
      },
      backgroundImage: {
        'hero-pattern': "url('https://images.unsplash.com/photo-1544928147-79a72f4a2f97?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')",
      }
    }
  }
}