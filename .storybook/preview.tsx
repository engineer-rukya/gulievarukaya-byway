import type { Preview } from '@storybook/react-vite'
import React from 'react'
import { Provider as ReduxProvider } from 'react-redux'
import { store } from '../src/app/store'
import { MockContextProvider } from '../src/context/MockContextProvider'

const preview: Preview = {
  decorators: [
    (Story) => (
      <ReduxProvider store={store}>
        <MockContextProvider>
          <Story />
        </MockContextProvider>
      </ReduxProvider>
    ),
  ],

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },

    a11y: {
      test: 'todo',
    },
  },
}

export default preview