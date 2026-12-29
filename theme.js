// Apply the saved color mode before first paint to avoid a flash.
      try {
        var saved = JSON.parse(localStorage.getItem('usk.theme') || '{}');
        var mode = saved.mode || 'system';
        if (mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)) {
          document.documentElement.classList.add('dark');
        }
      } catch (e) {}