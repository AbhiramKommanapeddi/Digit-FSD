# AI Code Generator App

A full-stack application that takes a text prompt, uses an AI model to generate code, and displays the output with a modern UI.

## Features

- Node.js backend with Express
- React frontend with PWA template
- Prompt input and code output
- Syntax highlighting (react-syntax-highlighter)
- Copy-to-clipboard
- Loading animation and error handling

## Setup

### 1. Backend

- Go to the `backend` folder
- Add your OpenAI API key to `.env`:
  ```env
  OPENAI_API_KEY=your_openai_api_key_here
  PORT=5000
  ```
- Install dependencies:
  ```sh
  npm install
  ```
- Start the server:
  ```sh
  node index.js
  ```

### 2. Frontend

- Go to the `frontend` folder
- Install dependencies:
  ```sh
  npm install
  ```
- Start the React app:
  ```sh
  npm start
  ```

## Usage

- Open [http://localhost:3000](http://localhost:3000) in your browser
- Enter a prompt describing the code you want
- Click "Generate Code" to see the AI-generated code
- Use "Copy to Clipboard" to copy the result

## Customization

- Update styles in `frontend/src/App.css`
- Change code block theme in `frontend/src/CodeBlock.js`

## Troubleshooting

- Ensure both backend and frontend are running
- Check `.env` for correct API key
- If CORS issues occur, verify backend is on port 5000

## License

MIT
