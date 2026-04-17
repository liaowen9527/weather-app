import {
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration
} from "@remix-run/react";

export default function App() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body
        style={{
          background:
            "radial-gradient(circle at top left, rgba(120, 196, 255, 0.35), transparent 32%), radial-gradient(circle at bottom right, rgba(255, 198, 120, 0.22), transparent 28%), linear-gradient(180deg, #eef7ff 0%, #f9fcff 52%, #ffffff 100%)",
          margin: 0,
          fontFamily: '"Avenir Next", "Trebuchet MS", sans-serif',
          color: "#102038"
        }}
      >
        <Outlet />
        <ScrollRestoration />
        <Scripts />
        <LiveReload />
      </body>
    </html>
  );
}
