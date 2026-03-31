type HeaderProps = {
  onOpenOrders: () => void;
  onOpenCart: () => void;
  onOpenAuth: () => void;
};

export default function Header({
  onOpenOrders,
  onOpenCart,
  onOpenAuth,
}: HeaderProps) {
  return (
    <header className="topbar">
      <div className="brand">eMarket</div>

      <div className="h-actions">
        <button className="btn" type="button" onClick={onOpenOrders}>
          Мої замовлення
        </button>

        <button className="btn" type="button" onClick={onOpenCart}>
          Кошик (<span id="cartCount">0</span>)
        </button>

        <div className="userInfo">👤 Гість</div>

        <button className="btn" type="button" onClick={onOpenAuth}>
          Вхід
        </button>
      </div>
    </header>
  );
}