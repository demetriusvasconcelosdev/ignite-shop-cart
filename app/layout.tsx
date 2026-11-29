import "./style.css";
export const metadata = { title: "Ignite Shop" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <main>
          <header>
            <b>◆　Ignite Shop</b>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
