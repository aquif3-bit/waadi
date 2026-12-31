import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, Search, MessageSquare, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ModalsAndWidgets() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    formatPrice,
    isSearchOpen,
    setIsSearchOpen,
    videoModal,
    setVideoModal,
    showNewsletterPopup,
    dismissNewsletterPopup,
    isChatOpen,
    setIsChatOpen,
    activeProducts,
  } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [popupEmail, setPopupEmail] = useState('');
  const [popupSubmitted, setPopupSubmitted] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      from: 'bot',
      text: 'Welcome to Wadi Gold! Ask our Austin team about our raw Yemeni honey harvests, PayPal checkout, or US shipping.',
    },
  ]);

  const filteredProducts = activeProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.region || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.tastingNotes || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChatSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatMessages((prev) => [
      ...prev,
      { from: 'user', text: msg },
      {
        from: 'bot',
        text: 'Thanks for messaging Wadi Gold! Our Austin team will follow up shortly, or reach us at care@goldenhiveaustin.com / (512) 489-7310.',
      },
    ]);
    setChatInput('');
  };

  return (
    <>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-[2px]">
          <div className="w-full max-w-md bg-bg-accent h-full flex flex-col shadow-2xl border-l border-rule">
            <div className="px-6 py-4 border-b border-rule flex items-center justify-between">
              <h2 className="font-heading text-2xl text-ink-dark">Your Cart</h2>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 text-ink hover:text-honey cursor-pointer"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-12 space-y-4">
                  <p className="text-ink-light">Your cart is empty.</p>
                  <Link
                    to="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="inline-block bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-6 py-3 rounded-control"
                  >
                    Browse harvests
                  </Link>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.variantId}-${item.purchaseType}`}
                    className="flex gap-4 pb-4 border-b border-rule"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-control bg-bg-warm shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-2">
                        <h3 className="font-heading text-lg text-ink-dark truncate">{item.name}</h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(idx)}
                          className="text-ink-faint hover:text-primary cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-ink-light">
                        {item.variantLabel} · {item.purchaseType}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-rule rounded-control bg-bg">
                          <button
                            type="button"
                            onClick={() => updateCartQty(idx, -1)}
                            className="px-2 py-1 text-ink hover:text-honey cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-medium text-ink-dark">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(idx, 1)}
                            className="px-2 py-1 text-ink hover:text-honey cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-medium text-honey">
                          {formatPrice(item.price * item.qty)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-rule bg-bg space-y-4">
                <div className="flex items-center justify-between">
                  <span className="label text-ink">Subtotal</span>
                  <span className="font-heading text-2xl text-honey">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                <p className="text-xs text-ink-light">
                  PayPal Only Accepted · Shipped directly from Yemen
                </p>
                <Link
                  to="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="block text-center w-full bg-[#0070ba] hover:bg-[#005ea6] text-white font-semibold label py-3.5 rounded-control transition-colors"
                >
                  Proceed to PayPal Checkout
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-start justify-center pt-20 px-4">
          <div className="w-full max-w-xl bg-bg-accent rounded-card shadow-2xl overflow-hidden border border-rule">
            <div className="p-4 border-b border-rule flex items-center gap-3">
              <Search className="w-5 h-5 text-honey" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search harvests, valleys, or tasting notes..."
                className="flex-1 bg-transparent text-ink-dark placeholder:text-ink-faint focus:outline-none text-sm"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="p-1 text-ink-light hover:text-honey cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
              {filteredProducts.map((p) => (
                <Link
                  key={p.id}
                  to={`/products/${p.slug}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="flex items-center gap-3 p-2 rounded-control hover:bg-bg-warm transition-colors"
                >
                  <img src={p.image} alt={p.name} className="w-12 h-12 rounded object-cover" />
                  <div>
                    <div className="font-heading text-lg text-ink-dark">{p.fullTitle || p.name}</div>
                    <div className="text-xs text-ink-light">
                      {p.region} · {p.tastingNotes}
                    </div>
                  </div>
                </Link>
              ))}
              {filteredProducts.length === 0 && (
                <p className="text-sm text-ink-light py-4 text-center">No matching harvests found.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {videoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setVideoModal(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-bg-accent border border-rule rounded-card overflow-hidden shadow-2xl p-6 text-white space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoModal(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={videoModal.poster}
              alt="Wadi Gold Harvest"
              className="w-full max-h-[60vh] object-cover rounded-control"
            />
            <div>
              <p className="label text-honey">Wadi Gold Dispatch</p>
              <h3 className="font-heading text-2xl text-white mt-1">
                From Yemeni cliffside hives to our Austin tasting room
              </h3>
              <p className="text-sm text-ink mt-1">
                Every autumn harvest is cold-spun in small lots and air-freighted in temperature-monitored drums.
              </p>
            </div>
          </div>
        </div>
      )}

      {showNewsletterPopup && (
        <div className="fixed bottom-5 left-5 z-40 w-[330px] max-w-[calc(100vw-2.5rem)] bg-bg-accent border-t-4 border-primary rounded-card shadow-2xl p-5 border border-rule">
          <button
            type="button"
            onClick={dismissNewsletterPopup}
            className="absolute top-3 right-3 text-ink-faint hover:text-honey cursor-pointer"
            aria-label="Dismiss newsletter popup"
          >
            <X className="w-4 h-4" />
          </button>
          <p className="label text-primary">Welcome to Wadi Gold</p>
          <h3 className="font-heading text-2xl text-ink-dark mt-1">Take 10% off your first jar</h3>
          <p className="text-xs text-ink mt-1.5 leading-relaxed">
            Join our Austin harvest list for early batch drops and tasting notes.
          </p>
          {popupSubmitted ? (
            <p className="mt-3 text-sm font-medium text-primary">
              Welcome! Use code WADIGOLD10 at checkout.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (popupEmail.trim()) setPopupSubmitted(true);
              }}
              className="mt-3 flex gap-2"
            >
              <input
                type="email"
                required
                value={popupEmail}
                onChange={(e) => setPopupEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 min-w-0 bg-bg border border-rule rounded-control px-3 py-2 text-xs text-ink-dark focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-3.5 py-2 rounded-control cursor-pointer shrink-0"
              >
                Unlock
              </button>
            </form>
          )}
        </div>
      )}

      <div className="fixed bottom-5 right-5 z-40">
        {isChatOpen && (
          <div className="mb-3 w-80 max-w-[calc(100vw-2.5rem)] bg-bg-accent border border-rule rounded-card shadow-2xl overflow-hidden flex flex-col">
            <div className="bg-primary text-inverse-bg-accent px-4 py-3 flex items-center justify-between">
              <div>
                <div className="label font-semibold">Wadi Gold Austin Desk</div>
                <div className="text-[11px] opacity-80">Replies in minutes · Mon–Sat</div>
              </div>
              <button
                type="button"
                onClick={() => setIsChatOpen(false)}
                className="opacity-80 hover:opacity-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-2.5 max-h-64 overflow-y-auto bg-bg text-xs">
              {chatMessages.map((m, i) => (
                <div
                  key={i}
                  className={`p-2.5 rounded-control max-w-[85%] ${
                    m.from === 'user'
                      ? 'ml-auto bg-primary text-inverse-bg-accent font-medium'
                      : 'bg-bg-accent border border-rule text-ink-dark'
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <form onSubmit={handleChatSend} className="p-2.5 border-t border-rule flex gap-2 bg-bg-accent">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask our Austin team..."
                className="flex-1 text-xs px-2.5 py-1.5 bg-bg border border-rule rounded-control text-ink-dark focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="p-2 bg-primary text-inverse-bg-accent rounded-control hover:bg-primary-hover cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsChatOpen((v) => !v)}
          aria-label="Chat with us"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-inverse-bg-accent font-semibold label px-5 py-3 rounded-full shadow-lg transition-colors cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Ask us</span>
        </button>
      </div>
    </>
  );
}
