export default defineAppConfig({
  ui: {
    colors: {
      primary: 'cobalt',
      secondary: 'cobalt-gray',
      success: 'green',
      info: 'cyan',
      warning: 'amber',
      error: 'red',
      neutral: 'cobalt-gray'
    },
    button: {
      slots: {
        base: 'cursor-pointer'
      }
    },
    formField: {
      slots: {
        error: 'animate-form-error'
      }
    }
  }
})
