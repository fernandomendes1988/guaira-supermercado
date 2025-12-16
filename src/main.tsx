import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

const App = () => {
  const [modalOpen, setModalOpen] = useState<'privacy' | 'terms' | null>(null);

  const currentYear = new Date().getFullYear();

  return (
    <>
      <style>{`
        :root {
          /* Paleta de Cores da Marca */
          --brand-blue: #2D4EB0;
          --brand-navy: #283498;
          --brand-blue-2: #2E62C7;
          --brand-orange: #F36522;
          --brand-orange-2: #FC8706;
          --brand-gray: #DEDEE1;
          --brand-dark-gray: #6D6967;
          --brand-white: #FFFFFF;
          
          /* Configurações Gerais */
          --gap-sm: 8px;
          --gap-md: 16px;
          --gap-lg: 32px;
          --radius: 8px;
          --container-width: 800px;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
          background-color: #f4f4f5;
          color: var(--brand-dark-gray);
          line-height: 1.6;
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        a {
          text-decoration: none;
          transition: all 0.2s ease;
        }

        /* Utilitários */
        .container {
          width: 100%;
          max-width: var(--container-width);
          margin: 0 auto;
          padding: 0 var(--gap-md);
        }

        /* Cabeçalho */
        header {
          background-color: var(--brand-navy);
          color: var(--brand-white);
          padding: var(--gap-md) 0;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--gap-md);
        }

        .brand-wrapper {
          display: flex;
          align-items: center;
          gap: var(--gap-md);
        }

        .brand-logo {
          height: 60px; /* Aumentado levemente para melhor visibilidade */
          width: auto;
          object-fit: contain;
          /* Fundo removido para logos brancos funcionarem no header escuro */
        }

        .brand-name {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--brand-white);
        }

        .header-nav {
          display: flex;
          gap: var(--gap-md);
          align-items: center;
        }

        .header-nav a {
          color: var(--brand-white);
          font-size: 0.9rem;
          opacity: 0.9;
        }

        .header-nav a:hover {
          opacity: 1;
          text-decoration: underline;
        }

        /* Hero Section */
        .hero {
          text-align: center;
          padding: 60px 0;
          background-color: var(--brand-white);
          border-bottom: 1px solid var(--brand-gray);
        }

        .hero h1 {
          color: var(--brand-blue);
          font-size: 2.5rem;
          margin-bottom: var(--gap-sm);
          line-height: 1.2;
        }

        .hero p {
          font-size: 1.2rem;
          color: var(--brand-dark-gray);
          margin-bottom: var(--gap-lg);
        }

        /* Botões */
        .btn-group {
          display: flex;
          justify-content: center;
          gap: var(--gap-md);
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 24px;
          border-radius: var(--radius);
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          text-align: center;
        }

        .btn-primary {
          background-color: var(--brand-orange);
          color: var(--brand-white);
          border: 2px solid var(--brand-orange);
        }

        .btn-primary:hover {
          background-color: var(--brand-orange-2);
          border-color: var(--brand-orange-2);
        }

        .btn-secondary {
          background-color: transparent;
          color: var(--brand-blue);
          border: 2px solid var(--brand-blue);
        }

        .btn-secondary:hover {
          background-color: var(--brand-gray);
          color: var(--brand-navy);
        }

        /* Seção Contato */
        .contact-section {
          padding: var(--gap-lg) 0;
          flex: 1;
        }

        .card {
          background: var(--brand-white);
          border: 1px solid var(--brand-gray);
          border-radius: var(--radius);
          padding: var(--gap-lg);
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }

        .contact-list {
          list-style: none;
        }

        .contact-list li {
          margin-bottom: var(--gap-md);
          display: flex;
          align-items: center;
          gap: var(--gap-sm);
        }

        .contact-list a {
          color: var(--brand-blue);
          font-weight: 500;
        }

        .contact-list a:hover {
          color: var(--brand-blue-2);
        }

        .social-links {
          margin-top: var(--gap-lg);
          padding-top: var(--gap-md);
          border-top: 1px solid var(--brand-gray);
          display: flex;
          gap: var(--gap-md);
        }

        /* Rodapé */
        footer {
          background-color: var(--brand-blue);
          color: var(--brand-white);
          text-align: center;
          padding: var(--gap-lg) 0;
          font-size: 0.9rem;
          margin-top: auto;
        }

        .footer-links {
          margin-top: var(--gap-sm);
        }

        .footer-links button {
          background: none;
          border: none;
          color: var(--brand-white);
          opacity: 0.8;
          margin: 0 10px;
          font-size: 0.85rem;
          cursor: pointer;
          text-decoration: underline;
        }

        .footer-links button:hover {
          opacity: 1;
        }

        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0,0,0,0.7);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--gap-md);
        }

        .modal-content {
          background: var(--brand-white);
          padding: var(--gap-lg);
          border-radius: var(--radius);
          max-width: 600px;
          width: 100%;
          position: relative;
          max-height: 80vh;
          overflow-y: auto;
        }

        .modal-header {
          margin-bottom: var(--gap-md);
          border-bottom: 1px solid var(--brand-gray);
          padding-bottom: var(--gap-sm);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h2 {
          color: var(--brand-navy);
          font-size: 1.2rem;
        }

        .close-btn {
          background: none;
          border: none;
          color: var(--brand-dark-gray);
          font-weight: bold;
          font-size: 1.5rem;
          cursor: pointer;
          line-height: 1;
        }

        .modal-body p {
          margin-bottom: var(--gap-sm);
          font-size: 0.95rem;
        }

        /* Mobile Adjustments */
        @media (max-width: 600px) {
            .header-content {
                flex-direction: column;
                text-align: center;
            }
            .brand-wrapper {
              flex-direction: column;
              gap: var(--gap-sm);
            }
            .header-nav {
                margin-top: var(--gap-sm);
                justify-content: center;
            }
            .header-nav a {
                margin: 0 8px;
            }
            .btn-group {
                flex-direction: column;
                width: 100%;
            }
            .btn {
                width: 100%;
            }
            .hero h1 {
                font-size: 2rem;
            }
        }
      `}</style>

      <header>
        <div className="container header-content">
          <div className="brand-wrapper">
            <img src="logo.png" alt="Guaíra Supermercado" className="brand-logo" />
            <div className="brand-name">Guaíra Supermercado</div>
          </div>
          <nav className="header-nav">
            <a href="#contato">Como chegar</a>
            <a href="https://www.facebook.com/guairasupermercadoburitisrondonia" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.instagram.com/guairasupermercado" target="_blank" rel="noopener noreferrer">Instagram</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <h1>Guaíra Supermercado</h1>
            <p>Desde 1999 atendendo as famílias de Buritis.</p>
            
            <div className="btn-group">
              <a href="tel:+556932382519" className="btn btn-primary">Ligar agora</a>
              <a href="https://www.google.com/maps?q=AV.+Porto+Velho,+02,+Buritis+-+RO" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Ver no Google Maps</a>
            </div>
          </div>
        </section>

        {/* Seção Contato */}
        <section id="contato" className="contact-section">
          <div className="container">
            <div className="card">
              <h2 style={{ color: 'var(--brand-navy)', marginBottom: '16px' }}>Informações de Contato</h2>
              <ul className="contact-list">
                <li>
                  <strong>Endereço:</strong>
                  <a href="https://www.google.com/maps?q=AV.+Porto+Velho,+02,+Buritis+-+RO" target="_blank" rel="noopener noreferrer">
                    AV. Porto Velho, 02 – Buritis/RO – Brasil
                  </a>
                </li>
                <li>
                  <strong>Telefone:</strong>
                  <a href="tel:+556932382519">+55 (69) 3238-2519</a>
                </li>
                <li>
                  <strong>E-mail:</strong>
                  <a href="mailto:financeiroguaira@outlook.com">financeiroguaira@outlook.com</a>
                </li>
              </ul>

              <div className="social-links">
                <a href="https://www.facebook.com/guairasupermercadoburitisrondonia" target="_blank" rel="noopener noreferrer">Facebook</a>
                <a href="https://www.instagram.com/guairasupermercado" target="_blank" rel="noopener noreferrer">Instagram</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>&copy; {currentYear} Guaíra Supermercado. Todos os direitos reservados.</p>
          <div className="footer-links">
            <button onClick={() => setModalOpen('privacy')}>Política de Privacidade</button>
            <button onClick={() => setModalOpen('terms')}>Termos de Uso</button>
          </div>
        </div>
      </footer>

      {modalOpen === 'privacy' && (
        <div className="modal-overlay" onClick={() => setModalOpen(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Política de Privacidade</h2>
              <button className="close-btn" onClick={() => setModalOpen(null)}>&times;</button>
            </div>
            <div className="modal-body">
              <p>Este site tem como único objetivo fornecer informações institucionais sobre o Guaíra Supermercado, como endereço, telefone e horário de funcionamento.</p>
              <p><strong>Coleta de Dados:</strong> Nós não coletamos, armazenamos ou processamos dados pessoais através deste site. Não utilizamos cookies próprios de rastreamento.</p>
              <p><strong>Links Externos:</strong> Ao clicar em links para serviços de terceiros (como Google Maps, Facebook ou Instagram), você será redirecionado para plataformas que possuem suas próprias políticas de privacidade e termos de uso.</p>
              <p>Para dúvidas relacionadas à privacidade, entre em contato através do e-mail oficial informado no site.</p>
            </div>
          </div>
        </div>
      )}

      {modalOpen === 'terms' && (
        <div className="modal-overlay" onClick={() => setModalOpen(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Termos de Uso</h2>
              <button className="close-btn" onClick={() => setModalOpen(null)}>&times;</button>
            </div>
            <div className="modal-body">
              <p>Bem-vindo ao site institucional do Guaíra Supermercado.</p>
              <p><strong>Caráter Informativo:</strong> O conteúdo deste site é meramente informativo. Ofertas, preços e horários de funcionamento podem sofrer alterações sem aviso prévio no site. Recomendamos confirmar informações sensíveis diretamente pelo telefone ou em nossas redes sociais oficiais.</p>
              <p><strong>Propriedade Intelectual:</strong> A marca Guaíra Supermercado e seus logotipos são de propriedade da empresa.</p>
              <p>Ao utilizar este site, você concorda que o uso é feito sob sua inteira responsabilidade.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
