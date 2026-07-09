import { useState } from "react";
import { MapPin, Phone, Search, ShoppingBag, ChevronDown, Heart, Truck, ShieldCheck, Award, Sparkles } from "lucide-react";
import "./App.css";
import heroImg from "./assets/hero-jewelry.jpg";
import catWedding from "./assets/cat-wedding.jpg";
import catNecklace from "./assets/cat-necklace.jpg";
import catEarrings from "./assets/cat-earrings.jpg";
import catBracelet from "./assets/cat-bracelet.jpg";
import catGift from "./assets/cat-gift.jpg";
import bannerSilver from "./assets/banner-silver.jpg";
import bannerDiamond from "./assets/banner-diamond.jpg";
import collectionModel from "./assets/collection-model.jpg";
import logoImg from "./assets/anhtrangsuc/logo.png";

const jewelryImages = import.meta.glob("./assets/anhtrangsuc/*.jpg", { eager: true, import: "default" });

const navItems = [
  { label: "TRANG SỨC", hasChildren: true },
  { label: "TRANG SỨC CƯỚI", hasChildren: true },
//   { label: "KIM CƯƠNG VIÊN" },
  { label: "QUÀ TẶNG", hasChildren: true },
//   { label: "ĐỒNG HỒ", hasChildren: true },
  { label: "VÀNG" },
  { label: "BẠC" },
  { label: "TREND" },
];

const trending = [
  { name: "Nhẫn cưới kim cương", img: catWedding },
  { name: "Dây chuyền liền mặt", img: catNecklace },
  { name: "Bông tai kim cương", img: catEarrings },
  { name: "Vòng tay chỉ đỏ", img: catBracelet },
  { name: "Linh vật vàng", img: catGift },
  { name: "Nhẫn nữ đính đá", img: catWedding },
];

const productGroups = [
  { id: "all", label: "Tất cả" },
  { id: "ring", label: "Nhẫn" },
  { id: "necklace", label: "Dây chuyền" },
  { id: "bracelet", label: "Vòng tay" },
  { id: "earring", label: "Bông tai" },
];

const initialProducts = Object.entries(jewelryImages).map(([path, img], index) => {
  const categories = ["ring", "necklace", "bracelet", "earring"];
  const skuPrefixes = { ring: "NK", necklace: "DC", bracelet: "VT", earring: "BT" };
  const namesByCategory = {
    ring: ["Nhẫn Kim Cương Solitaire 18K", "Nhẫn Vàng Nữ Cầu Kì", "Nhẫn Cưới Đính Đá", "Nhẫn Bạch Kim Mỏng"],
    necklace: ["Dây Chuyền Vàng 18K Đính Kim Cương", "Mặt Dây Chuyền Đá Quý", "Dây Chuyền Cổ Điển", "Dây Chuyền Bạc Cao Cấp"],
    bracelet: ["Vòng Tay Vàng 24K Chỉ Đỏ", "Lắc Tay Bạch Kim Cao Cấp", "Vòng Tay Kim Cương", "Vòng Tay Cổ Điển"],
    earring: ["Bông Tai Kim Cương Cổ Điển", "Hoa Tai Vàng Nguyên Khối", "Bông Tai Đá Quý", "Hoa Tai Cưới Sang Trọng"],
  };
  const stockLevels = [24, 12, 8, 15, 20, 5, 18, 10, 3, 7, 22, 14, 9, 11, 16, 6, 13, 25, 19, 4];

  const category = categories[index % categories.length];
  const skuPrefix = skuPrefixes[category];
  const name = namesByCategory[category][index % namesByCategory[category].length];
  const price = ["38.500.000₫", "24.900.000₫", "18.750.000₫", "12.300.000₫", "29.800.000₫", "16.400.000₫", "21.600.000₫", "14.900.000₫", "45.000.000₫", "11.200.000₫"][index % 10];
  const oldPrice = index % 3 === 0 ? ["42.000.000₫", "27.500.000₫", "20.000.000₫", "15.000.000₫"][index % 4] : null;
  const tag = index === 0 ? "Bán chạy" : index === 1 ? "Mới" : index === 2 ? "Hot" : undefined;
  const stock = stockLevels[index % stockLevels.length];
  const status = stock <= 5 ? "Sắp hết" : "Đang bán";
  const sku = `${skuPrefix}-${String(index + 1).padStart(3, "0")}`;

  return {
    id: `product-${index}`,
    name: `${name} ${index + 1}`,
    price,
    old: oldPrice,
    img,
    tag,
    category,
    source: path,
    sku,
    stock,
    status,
  };
});

const collections = [
  { name: "TRANG SỨC", desc: "Vàng - Bạc - Đá quý", img: catNecklace },
  { name: "TRANG SỨC CƯỚI", desc: "Nhẫn cưới - Nhẫn cầu hôn", img: catWedding },
  { name: "KIM CƯƠNG VIÊN", desc: "Kiểm định GIA quốc tế", img: bannerDiamond },
  { name: "QUÀ TẶNG", desc: "Linh vật - Quà biếu", img: catGift },
];

const adminSections = [
  { id: "products", label: "Quản lý sản phẩm", desc: "Kho hàng và giá bán" },
  { id: "cart", label: "Giỏ hàng", desc: "Danh sách hàng chờ thanh toán" },
  { id: "orders", label: "Đặt hàng", desc: "Tạo và xử lý đơn" },
  { id: "transactions", label: "Lịch sử giao dịch", desc: "Theo dõi thanh toán" },
  { id: "customers", label: "Quản lý khách hàng", desc: "Thông tin và phân nhóm" },
  { id: "gold", label: "Điều chỉnh giá vàng", desc: "Cập nhật bảng giá" },
];

const initialCartItems = [
  { id: "cart-1", name: "Nhẫn cưới Sapphire", qty: 1, price: "29.800.000₫", note: "Đóng hộp riêng", img: catWedding, sku: "NK-001", category: "ring" },
  { id: "cart-2", name: "Dây chuyền bạch kim", qty: 2, price: "12.300.000₫", note: "Giao trong ngày", img: catNecklace, sku: "DC-002", category: "necklace" },
];

const initialOrderList = [
  { id: "OD-2048", customer: "Nguyễn Minh An", customerCode: "KH-101", items: "NK-001, DC-002", total: "57.900.000₫", status: "Chờ xác nhận" },
  { id: "OD-2049", customer: "Trần Hồng Nhung", customerCode: "KH-102", items: "BT-003", total: "84.250.000₫", status: "Đang giao" },
  { id: "OD-2050", customer: "Phạm Quang Huy", customerCode: "KH-103", items: "VT-004, DC-005", total: "32.700.000₫", status: "Hoàn tất" },
];

const transactions = [
  { id: "TX-1001", customer: "Lê Thị Vân", method: "Chuyển khoản", amount: "19.000.000₫", time: "09:15", order: "OD-2048" },
  { id: "TX-1002", customer: "Hoàng Đức Mạnh", method: "Tiền mặt", amount: "7.500.000₫", time: "11:20", order: "OD-2049" },
  { id: "TX-1003", customer: "Đỗ Minh Quân", method: "VNPAY", amount: "42.900.000₫", time: "14:40", order: "OD-2050" },
];

const initialCustomerRows = [
  { name: "Mai Linh", phone: "0909 111 222", tier: "Thành viên", orders: 12 },
  { name: "Bùi Thanh Tùng", phone: "0912 333 444", tier: "Thành viên", orders: 3 },
  { name: "Lưu Mỹ Duyên", phone: "0934 555 666", tier: "Thành viên", orders: 9 },
];

const goldRates = [
  { name: "Vàng 24K", buy: "3.970.000₫", sell: "4.090.000₫" },
  { name: "Vàng 18K", buy: "2.980.000₫", sell: "3.070.000₫" },
  { name: "Vàng 14K", buy: "2.320.000₫", sell: "2.410.000₫" },
];

function App() {
  const [isAdminView, setIsAdminView] = useState(false);
  const [activePanel, setActivePanel] = useState("products");
  const [currentView, setCurrentView] = useState("home");
  const [cartCount, setCartCount] = useState(initialCartItems.length);
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [products, setProducts] = useState(initialProducts);
  const [customerRows, setCustomerRows] = useState(initialCustomerRows);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: "", sku: "", category: "ring", price: "", stock: 10, status: "Đang bán", img: "" });
  const [newCustomer, setNewCustomer] = useState({ name: "", phone: "", tier: "Thành viên", orders: 0 });
  const [newOrder, setNewOrder] = useState({ id: "", customer: "", customerCode: "", address: "", items: "", method: "COD", total: "", status: "Chờ xác nhận" });
  const [orderRows, setOrderRows] = useState(initialOrderList);
  const [customerView, setCustomerView] = useState("profile");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllProducts, setShowAllProducts] = useState(false);

  const featuredProducts = products.slice(0, 8);
  const inventoryItems = products.slice(0, 10);
  const customerOrders = orderRows;
  const customerProfile = {
    name: "Nguyễn Văn A",
    email: "van.a@example.com",
    phone: "0909 123 456",
    memberSince: "02/2026",
    address: "Số 12, Đường Lê Lợi, Quận 1",
  };
  const customerWishlist = [
    { name: "Nhẫn Kim Cương Solitaire 18K", sku: "NK-001" },
    { name: "Dây Chuyền Vàng 18K Đính Kim Cương", sku: "DC-002" },
  ];

  const pageSize = 8;
  const filteredProducts = activeCategory === "all" ? products : products.filter((product) => product.category === activeCategory);
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const displayedProducts = showAllProducts
    ? filteredProducts
    : filteredProducts.slice((safePage - 1) * pageSize, safePage * pageSize);

  const productCategories = productGroups.filter((group) => group.id !== "all");

  const handleCreateProduct = (event) => {
    event.preventDefault();
    const productToSave = {
      id: editingProductId || `product-${Date.now()}`,
      name: newProduct.name || "Sản phẩm mới",
      sku: newProduct.sku || `SP-${Date.now()}`,
      category: newProduct.category,
      price: newProduct.price || "0₫",
      old: null,
      img: newProduct.img || featuredProducts[0]?.img || catWedding,
      tag: editingProductId ? newProduct.tag || "" : "Mới",
      stock: Number(newProduct.stock) || 0,
      status: Number(newProduct.stock) <= 5 ? "Sắp hết" : "Đang bán",
      source: "",
    };

    if (editingProductId) {
      setProducts((prev) => prev.map((item) => (item.id === editingProductId ? productToSave : item)));
    } else {
      setProducts((prev) => [productToSave, ...prev]);
    }

    setShowProductForm(false);
    setEditingProductId(null);
    setNewProduct({ name: "", sku: "", category: "ring", price: "", stock: 10, status: "Đang bán", img: "" });
  };

  const handleProductImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setNewProduct((prev) => ({ ...prev, img: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleEditProduct = (product) => {
    setEditingProductId(product.id);
    setNewProduct({
      name: product.name,
      sku: product.sku,
      category: product.category,
      price: product.price,
      stock: product.stock,
      status: product.status,
      img: product.img,
    });
    setShowProductForm(true);
  };

  const handleDeleteProduct = (productId) => {
    setProducts((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleCreateCustomer = (event) => {
    event.preventDefault();
    setCustomerRows((prev) => [
      { ...newCustomer, orders: Number(newCustomer.orders) || 0 },
      ...prev,
    ]);
    setShowCustomerForm(false);
    setNewCustomer({ name: "", phone: "", tier: "Thành viên", orders: 0 });
  };

  const handleCreateOrder = (event) => {
    event.preventDefault();
    const orderToSave = {
      id: newOrder.id || `OD-${Date.now()}`,
      customer: newOrder.customer || "Khách hàng mới",
      customerCode: newOrder.customerCode || "KH-000",
      items: newOrder.items || "CHƯA CẬP NHẬT",
      total: newOrder.total || "0₫",
      status: newOrder.status,
      method: newOrder.method,
      address: newOrder.address,
    };
    setOrderRows((prev) => [orderToSave, ...prev]);
    setShowOrderForm(false);
    setNewOrder({ id: "", customer: "", customerCode: "", address: "", items: "", method: "COD", total: "", status: "Chờ xác nhận" });
  };

  const handleAddToCart = (product) => {
    setCartCount((value) => value + 1);
    setCartItems((items) => {
      const existing = items.find((item) => item.id === product.id);
      if (existing) {
        return items.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...items, { 
        id: product.id,
        name: product.name, 
        price: product.price, 
        qty: 1, 
        img: product.img,
        sku: product.sku,
        category: product.category
      }];
    });
    setIsCartOpen(true);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
    setShowAllProducts(false);
  };

  const renderCartSidebar = () => (
    <>
      <div className={`cart-backdrop ${isCartOpen ? "open" : ""}`} onClick={() => setIsCartOpen(false)} />
      <aside className={`cart-sidebar ${isCartOpen ? "open" : ""}`}>
        <div className="cart-sidebar-header">
          <div>
            <p className="section-eyebrow">GIỎ HÀNG</p>
            <h3>Danh sách sản phẩm</h3>
          </div>
          <button className="close-cart-btn" onClick={() => setIsCartOpen(false)} aria-label="Đóng giỏ hàng">
            ×
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty-state">
            <p>Giỏ hàng hiện đang trống.</p>
            <button className="btn btn-primary" onClick={() => setIsCartOpen(false)}>Tiếp tục mua sắm</button>
          </div>
        ) : (
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.name} className="cart-item">
                <img src={item.img} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-price">{item.price}</p>
                  <p className="cart-item-qty">Số lượng: {item.qty}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>
    </>
  );

  const renderStaticPage = () => {
    const pages = {
      privacy: {
        title: "Bảo mật thông tin",
        body: (
          <div className="static-page">
            <div className="static-hero">
              <img src={heroImg} alt="Bảo mật" className="static-hero-image" />
            </div>
            <div className="static-content">
              <p>
                LUXE cam kết bảo vệ quyền riêng tư của khách hàng. Mọi thông tin cá nhân (họ tên, số điện thoại, địa chỉ, email) được thu thập
                nhằm mục đích xử lý đơn hàng, hỗ trợ sau bán và các chương trình chăm sóc khách hàng khi có sự đồng ý của bạn.
              </p>
              <h3>Những gì chúng tôi thu thập</h3>
              <ul>
                <li>Thông tin liên hệ: tên, số điện thoại, địa chỉ giao hàng, email.</li>
                <li>Chi tiết đơn hàng và lịch sử mua sắm để phục vụ hỗ trợ và bảo hành.</li>
                <li>Thông tin thanh toán (nếu cần) chỉ được lưu trữ theo quy định và chuẩn bảo mật.</li>
              </ul>
              <h3>Quyền của bạn</h3>
              <p>Bạn có quyền yêu cầu truy cập, chỉnh sửa hoặc xóa thông tin cá nhân. Liên hệ hotline hoặc email để được hỗ trợ.</p>
            </div>
          </div>
        ),
      },
      terms: {
        title: "Điều khoản dịch vụ",
        body: (
          <div className="static-page">
            <div className="static-hero small">
              <img src={collectionModel} alt="Điều khoản" className="static-hero-image" />
            </div>
            <div className="static-content">
              <p>
                Những điều khoản này quy định việc sử dụng website và dịch vụ của LUXE. Khi đặt hàng, bạn đồng ý với các điều kiện bán hàng,
                chính sách đổi trả và bảo hành được nêu tại trang web.
              </p>
              <h3>Điểm chính</h3>
              <ul>
                <li>Đơn hàng được xác nhận sau khi thanh toán hoặc khi kho chấp thuận đặt hàng.</li>
                <li>Thay đổi hoặc hủy đơn có thể bị giới hạn tùy theo trạng thái xử lý.</li>
                <li>Quyền sở hữu sản phẩm chuyển giao khi giao hàng thành công và thanh toán hoàn tất theo thỏa thuận.</li>
              </ul>
              <p>Vui lòng đọc đầy đủ các điều khoản trước khi sử dụng dịch vụ. Liên hệ bộ phận hỗ trợ nếu có thắc mắc.</p>
            </div>
          </div>
        ),
      },
      payment: {
        title: "Thanh toán",
        body: (
          <div className="static-page">
            <div className="static-hero">
              <img src={bannerSilver} alt="Thanh toán" className="static-hero-image" />
            </div>
            <div className="static-content">
              <p>
                LUXE hỗ trợ nhiều phương thức thanh toán an toàn: tiền mặt khi nhận hàng (COD), chuyển khoản ngân hàng và ví điện tử (VNPAY).
              </p>
              <h3>Hướng dẫn thanh toán</h3>
              <ul>
                <li>
                  <strong>COD:</strong> Thanh toán bằng tiền mặt khi nhận hàng. Một số đơn hàng có thể không hỗ trợ COD tùy khu vực.
                </li>
                <li>
                  <strong>Chuyển khoản:</strong> Sau khi đặt đơn, bạn có thể chuyển khoản theo hướng dẫn và gửi xác nhận để đơn được xử lý nhanh.
                </li>
                <li>
                  <strong>VNPAY:</strong> Thanh toán trực tuyến nhanh chóng, bảo mật bằng mã OTP do ngân hàng cấp.
                </li>
              </ul>
              <h3>Bảo mật giao dịch</h3>
              <p>Thông tin thẻ/tài khoản được mã hóa theo tiêu chuẩn và không được lưu trữ trái phép trên hệ thống của chúng tôi.</p>
            </div>
          </div>
        ),
      },
      shipping: {
        title: "Vận chuyển",
        body: (
          <div className="static-page">
            <div className="static-hero small">
              <img src={bannerDiamond} alt="Vận chuyển" className="static-hero-image" />
            </div>
            <div className="static-content">
              <p>
                LUXE hợp tác với các đơn vị vận chuyển uy tín để giao hàng an toàn trên toàn quốc. Thời gian giao hàng phụ thuộc vào khu vực và phương thức
                giao nhận bạn chọn.
              </p>
              <h3>Thời gian & Phí</h3>
              <ul>
                <li>Giao hàng nội thành: 1-2 ngày làm việc.</li>
                <li>Giao hàng liên tỉnh: 2-5 ngày làm việc tùy địa điểm.</li>
                <li>Miễn phí vận chuyển cho đơn hàng đạt mức tối thiểu (thông tin hiển thị tại trang thanh toán).</li>
              </ul>
              <h3>Kiểm tra & nhận hàng</h3>
              <p>Khách vui lòng kiểm tra kiện hàng khi nhận; nếu phát hiện hư hỏng hoặc thiếu, ghi nhận và từ chối nhận hàng hoặc liên hệ ngay với hotline.</p>
            </div>
          </div>
        ),
      },
      care: {
        title: "Bảo quản trang sức",
        body: (
          <div className="static-page">
            <div className="static-hero">
              <img src={catNecklace} alt="Bảo quản" className="static-hero-image" />
            </div>
            <div className="static-content">
              <p>
                Để giữ trang sức luôn sáng bóng và bền bỉ, LUXE khuyến nghị một số phương pháp bảo quản và vệ sinh đơn giản nhưng hiệu quả.
              </p>
              <h3>Lưu ý khi sử dụng</h3>
              <ul>
                <li>Tránh tiếp xúc với hóa chất mạnh (nước rửa, nước hoa, hóa chất tẩy rửa).</li>
                <li>Không đeo trang sức khi vận động mạnh, tắm biển hoặc tẩy rửa.</li>
              </ul>
              <h3>Vệ sinh & bảo quản</h3>
              <ul>
                <li>Dùng khăn mềm lau nhẹ sau mỗi lần sử dụng để loại bỏ mồ hôi và dầu thừa.</li>
                <li>Bảo quản riêng từng món trong hộp hoặc túi vải để tránh trầy xước.</li>
                <li>Với đá quý: kiểm tra định kỳ độ cố định và nhờ kỹ thuật viên bảo dưỡng khi cần.</li>
              </ul>
              <p>Nếu cần dịch vụ vệ sinh chuyên nghiệp hoặc bảo dưỡng, liên hệ trung tâm dịch vụ của LUXE.</p>
            </div>
          </div>
        ),
      },
      about: {
        title: "Giới thiệu",
        body: (
          <div className="static-page">
            <div className="static-hero">
              <img src={collectionModel} alt="Giới thiệu" className="static-hero-image" />
            </div>
            <div className="static-content">
              <p>
                LUXE là thương hiệu trang sức cao cấp ra đời từ niềm đam mê chế tác tinh xảo và tôn vinh giá trị truyền thống. Chúng tôi kết hợp kỹ
                thuật thủ công với thiết kế hiện đại để tạo ra những tác phẩm mang dấu ấn riêng.
              </p>
              <h3>Sứ mệnh</h3>
              <p>Mang tới khách hàng trải nghiệm trang sức cao cấp, bền vững và dịch vụ tận tâm.</p>
              <h3>Cam kết</h3>
              <ul>
                <li>Nguyên liệu chính hãng, có chứng nhận (với kim cương GIA khi áp dụng).</li>
                <li>Bảo hành, đánh bóng và hỗ trợ sau bán hàng chuyên nghiệp.</li>
              </ul>
            </div>
          </div>
        ),
      },
      stores: {
        title: "Hệ thống cửa hàng",
        body: (
          <div className="static-page">
            <div className="static-hero small">
              <img src={catWedding} alt="Cửa hàng" className="static-hero-image" />
            </div>
            <div className="static-content">
              <p>Danh sách các cửa hàng LUXE và thông tin liên hệ. Giờ làm việc và địa chỉ có thể thay đổi, vui lòng gọi trước khi đến.</p>
              <h3>Cửa hàng tiêu biểu</h3>
              <ul>
                <li>Hà Nội — 12 Lê Lợi, Hoàn Kiếm. Giờ làm việc: 9:00 - 18:00 (T2-T7).</li>
                <li>TP. HCM — 45 Nguyễn Huệ, Quận 1. Giờ làm việc: 9:00 - 19:00 (T2-T7).</li>
                <li>Đà Nẵng — 88 Bạch Đằng. Giờ làm việc: 9:00 - 17:30 (T2-T7).</li>
              </ul>
              <p>Liên hệ: hotline 1800 1168 để biết thêm chi tiết và đặt lịch tư vấn tại cửa hàng.</p>
            </div>
          </div>
        ),
      },
    };

    const page = pages[currentView] || { title: "Thông tin", body: "Nội dung đang cập nhật." };

    return (
      <div className="app-shell">
        <div className="topbar">
          <div className="page-container topbar-inner">
            <button className="topbar-btn" onClick={() => setCurrentView("home")}>
              ← Về trang chủ
            </button>
            <div className="topbar-actions">
              <button className="topbar-btn" onClick={() => setIsCartOpen(true)}>
                <ShoppingBag className="icon-sm" /> Giỏ hàng ({cartCount})
              </button>
            </div>
          </div>
        </div>

        <header className="site-header">
          <div className="page-container header-inner">
            <button className="logo" onClick={() => { setCurrentView("home"); setIsAdminView(false); }}>
              <div className="logo-box">L</div>
              <span className="logo-text">LUXE</span>
            </button>
          </div>
        </header>

        <section className="section">
          <div className="page-container">
            <div className="section-header">
              <div>
                <p className="section-eyebrow">{page.title.toUpperCase()}</p>
                <h2 className="section-title">{page.title}</h2>
              </div>
            </div>
            <div className="table-card">
              <div style={{ padding: 16 }}>
                <p>{page.body}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  };

  const renderHomePage = () => (
    <div className="app-shell">
      <div className="topbar">
        <div className="page-container topbar-inner">
          <button className="topbar-btn">
            <MapPin className="icon-sm" /> Địa chỉ cửa hàng
          </button>
          <div className="topbar-actions">
            <a href="tel:18001168" className="topbar-btn topbar-link">
              <Phone className="icon-sm accent" /> <span className="topbar-phone">1800 1168</span>
            </a>
            <button className="topbar-btn" onClick={() => setIsCartOpen(true)}>
              <ShoppingBag className="icon-sm" /> Giỏ hàng ({cartCount})
            </button>
            <button className="topbar-btn" onClick={() => setCurrentView("customer")}>Tài khoản</button>
            <button className="topbar-btn admin-toggle-btn" onClick={() => setIsAdminView(true)}>
              Bảng quản trị
            </button>
            <button type="button" className="btn btn-primary" onClick={() => setCurrentView("customer")}>Bảng điều khiển của khách hàng</button>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="page-container header-inner">
          <a href="/" className="logo">
            <div className="logo-box">
              <img src={logoImg} alt="Luxe logo" className="logo-image" />
            </div>
            <span className="logo-text">TÊN CỬA HÀNG</span>
          </a>
          <div className="search-box">
            <div className="search-field">
              <Search className="search-icon" />
              <input type="text" placeholder="Tìm kiếm sản phẩm..." className="search-input" />
            </div>
          </div>
          <div className="header-actions">
            <button aria-label="Yêu thích" className="icon-button"><Heart className="icon-md" /></button>
            <button aria-label="Tài khoản" className="icon-button">Đăng nhập</button>
          </div>
        </div>
        <nav className="main-nav">
          <ul className="page-container nav-list">
            {navItems.map((it) => (
              <li key={it.label}>
                <button className="nav-button">
                  {it.label}
                  {it.hasChildren && <ChevronDown className="nav-icon" />}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section className="hero-section">
        <img src={heroImg} alt="Bộ sưu tập trang sức LUXE" width={1920} height={900} className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="page-container hero-panel">
            <div className="hero-copy">
              <p className="section-eyebrow">BỘ SƯU TẬP MỚI 2026</p>
              <h1 className="hero-title">
                Tinh Hoa <em className="hero-accent">Vàng & Kim Cương</em>
              </h1>
              <p className="hero-text">
                Mỗi tác phẩm là một câu chuyện được chế tác thủ công bởi những nghệ nhân hàng đầu Việt Nam.
              </p>
              <div className="hero-actions">
                <button className="btn btn-primary" onClick={() => { setCurrentView("catalog"); setShowAllProducts(true); }}>KHÁM PHÁ NGAY</button>
                <button className="btn btn-secondary" onClick={() => { setCurrentView("catalog"); setShowAllProducts(true); }}>MUA NGAY</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-section">
        <div className="page-container trust-grid">
          {[
            { icon: ShieldCheck, title: "Kiểm định GIA", desc: "Kim cương chuẩn quốc tế" },
            { icon: Award, title: "Bảo hành trọn đời", desc: "Đánh bóng & làm mới miễn phí" },
            { icon: Truck, title: "Giao hàng nội thành", desc: "Miễn phí đơn từ 2 triệu" },
            { icon: Sparkles, title: "Đổi trả 7 ngày", desc: "Hoàn tiền 100%" },
          ].map((f) => (
            <div key={f.title} className="trust-item">
              <div className="trust-icon">
                <f.icon className="icon-md" />
              </div>
              <div>
                <p className="trust-title">{f.title}</p>
                <p className="trust-desc">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="page-container">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">XU HƯỚNG</p>
              <h2 className="section-title">Tìm kiếm nổi bật</h2>
            </div>
            <button className="section-link" onClick={() => { setCurrentView("catalog"); setShowAllProducts(true); }}>Xem tất cả →</button>
          </div>
          <div className="grid-6">
            {trending.map((t) => (
              <a key={t.name} href="#" className="trend-card">
                <div className="trend-image-wrap">
                  <img src={t.img} alt={t.name} width={400} height={400} loading="lazy" className="trend-image" />
                </div>
                <p className="trend-name">{t.name}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="page-container">
          <div className="section-header center">
            <div>
              <p className="section-eyebrow">DANH MỤC</p>
              <h2 className="section-title">Bộ sưu tập</h2>
            </div>
          </div>
          <div className="collection-grid">
            {collections.map((c) => (
              <a key={c.name} href="#" className="collection-card" onClick={(e) => { e.preventDefault(); setCurrentView("catalog"); setShowAllProducts(true); }}>
                <img src={c.img} alt={c.name} width={600} height={800} loading="lazy" className="collection-image" />
                <div className="collection-overlay" />
                <div className="collection-content">
                  <h3 className="collection-title">{c.name}</h3>
                  <p className="collection-desc">{c.desc}</p>
                  <p className="collection-cta">KHÁM PHÁ →</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-container">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">SẢN PHẨM</p>
              <h2 className="section-title">Bán chạy nhất</h2>
            </div>
            <button className="section-link" onClick={() => { setCurrentView("catalog"); setShowAllProducts(true); }}>Xem tất cả →</button>
          </div>
          <div className="product-grid">
            {featuredProducts.map((p) => (
              <article key={p.name} className="product-card">
                <div className="product-media">
                  <img src={p.img} alt={p.name} width={600} height={600} loading="lazy" className="product-image" />
                  {p.tag && <span className="product-tag">{p.tag.toUpperCase()}</span>}
                  <button aria-label="Yêu thích" className="favorite-btn">
                    <Heart className="icon-sm" />
                  </button>
                </div>
                <div className="product-info">
                  <h3 className="product-name">{p.name}</h3>
                  <div className="price-row">
                    <span className="price">{p.price}</span>
                    {p.old && <span className="old-price">{p.old}</span>}
                  </div>
                  <button className="add-to-cart-btn" onClick={() => handleAddToCart(p)}>Thêm vào giỏ hàng</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-section">
        <div className="page-container editorial-grid">
          <img src={collectionModel} alt="Bộ sưu tập Bảo Long" width={1200} height={1400} loading="lazy" className="editorial-image" />
          <div>
            <p className="section-eyebrow editorial-eyebrow">BỘ SƯU TẬP ĐỘC BẢN</p>
            <h2 className="editorial-title">
              Bảo Long — <em className="hero-accent">Rồng Vàng Việt</em>
            </h2>
            <p className="editorial-text">
              Lấy cảm hứng từ hình tượng Rồng thời Lý — biểu tượng của quyền lực và may mắn.
              Mỗi tác phẩm được chạm khắc thủ công trên vàng 18K nguyên khối, đính kim cương thiên nhiên
              được tuyển chọn kỹ lưỡng.
            </p>
            <div className="editorial-stats">
              {[
                ["120+", "Tác phẩm"],
                ["18K", "Vàng nguyên chất"],
                ["GIA", "Kiểm định"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="editorial-stat-number">{n}</p>
                  <p className="editorial-stat-label">{l}</p>
                </div>
              ))}
            </div>
            <button className="btn btn-gold" onClick={() => { setCurrentView("catalog"); setShowAllProducts(true); }}>XEM BỘ SƯU TẬP</button>
          </div>
        </div>
      </section>

      <section className="page-container banner-grid">
        {[
          { img: bannerSilver, tag: "BẠC MIẾNG", title: "Mua Bạc LUXE", desc: "Muốn gì có nấy — Hàng có sẵn toàn quốc", cta: "MUA NGAY", light: true },
          { img: bannerDiamond, tag: "KIM CƯƠNG VIÊN", title: "Kim Cương GIA", desc: "Kiểm định quốc tế — Cam kết chất lượng", cta: "TÌM HIỂU", light: false },
        ].map((b) => (
          <div key={b.title} className={`banner-card ${b.light ? "banner-card--light" : "banner-card--dark"}`}>
            <img src={b.img} alt={b.title} width={1400} height={700} loading="lazy" className="banner-image" />
            <div className="banner-overlay" />
            <div className="banner-content">
              <p className="banner-tag">{b.tag}</p>
              <h3 className="banner-title">{b.title}</h3>
              <p className="banner-desc">{b.desc}</p>
              <button
                className="banner-btn"
                onClick={() => {
                  if (b.cta === "MUA NGAY") {
                    setCurrentView("catalog");
                    setShowAllProducts(true);
                  } else if (b.cta === "TÌM HIỂU") {
                    setCurrentView("care");
                  } else {
                    setCurrentView("catalog");
                  }
                }}
              >
                {b.cta}
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* <section className="newsletter-section">
        <div className="newsletter-wrap">
          <p className="section-eyebrow">ƯU ĐÃI ĐỘC QUYỀN</p>
          <h2 className="section-title newsletter-title">Nhận thông tin sớm nhất</h2>
          <p className="newsletter-text">Đăng ký để nhận ưu đãi thành viên và tin bộ sưu tập mới.</p>
          <form className="newsletter-form" onSubmit={(event) => event.preventDefault()}>
            <input type="email" required placeholder="Email của bạn" className="newsletter-input" />
            <button type="button" className="btn btn-primary" onClick={() => setCurrentView("customer")}>ĐĂNG KÝ</button>
          </form>
        </div>
      </section> */}

      <footer className="footer">
        <div className="page-container footer-grid">
          <div>
            <div className="logo footer-brand">
              <div className="logo-box">L</div>
              <span className="logo-text">LUXE</span>
            </div>
            <p className="footer-copy">Thương hiệu trang sức cao cấp — Nơi tinh hoa gặp gỡ nghệ nhân Việt.</p>
            <p className="footer-contact">
              <Phone className="icon-sm accent" /> Hotline: <span className="footer-phone">1800 1168</span>
            </p>
          </div>
          {[
            { title: "Về cửa hàng", links: [ { label: "Giới thiệu", key: "about" }, { label: "Hệ thống cửa hàng", key: "stores" } ] },
            { title: "Hỗ trợ", links: [ { label: "Bảo quản trang sức", key: "care" } ] },
            { title: "Chính sách", links: [ { label: "Bảo mật thông tin", key: "privacy" }, { label: "Điều khoản dịch vụ", key: "terms" }, { label: "Thanh toán", key: "payment" }, { label: "Vận chuyển", key: "shipping" } ] },
          ].map((c) => (
            <div key={c.title} className="footer-links">
              <h4>{c.title.toUpperCase()}</h4>
              <ul>
                {c.links.map((l) => (
                  <li key={l.key}><a href="#" onClick={(e) => { e.preventDefault(); setCurrentView(l.key); }}>{l.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <div className="page-container footer-bottom-inner">
            <p>© 2026 LUXE Jewelry. All rights reserved.</p>
            <p>Thiết kế tinh xảo — Chế tác thủ công tại Việt Nam</p>
          </div>
        </div>
      </footer>
    </div>
  );

  const renderCustomerPage = () => (
    <div className="app-shell">
      <div className="topbar">
        <div className="page-container topbar-inner">
          <button className="topbar-btn" onClick={() => setCurrentView("home")}>← Về cửa hàng</button>
          <div className="topbar-actions">
            <button className="topbar-btn" onClick={() => setIsCartOpen(true)}>
              <ShoppingBag className="icon-sm" /> Giỏ hàng ({cartCount})
            </button>
            <button className="topbar-btn admin-toggle-btn" onClick={() => setIsAdminView(true)}>
              Bảng quản trị
            </button>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="page-container">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">TÀI KHOẢN</p>
              <h2 className="section-title">Xin chào, {customerProfile.name}</h2>
            </div>
            <div className="customer-actions">
              <button className={`btn ${customerView === "profile" ? "btn-primary" : "btn-secondary"}`} onClick={() => setCustomerView("profile")}>Hồ sơ</button>
              <button className={`btn ${customerView === "orders" ? "btn-primary" : "btn-secondary"}`} onClick={() => setCustomerView("orders")}>Đơn hàng</button>
              <button className={`btn ${customerView === "wishlist" ? "btn-primary" : "btn-secondary"}`} onClick={() => setCustomerView("wishlist")}>Yêu thích</button>
            </div>
          </div>

          {customerView === "profile" && (
            <div className="admin-panel">
              <div className="panel-header">
                <h2>Thông tin cá nhân</h2>
              </div>
              <div className="form-grid">
                <div className="table-card">
                  <div className="form-group">
                    <label>Họ tên</label>
                    <input type="text" value={customerProfile.name} readOnly />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="text" value={customerProfile.email} readOnly />
                  </div>
                  <div className="form-group">
                    <label>Điện thoại</label>
                    <input type="text" value={customerProfile.phone} readOnly />
                  </div>
                  <div className="form-group">
                    <label>Địa chỉ</label>
                    <input type="text" value={customerProfile.address} readOnly />
                  </div>
                </div>
                <div className="summary-card wide">
                  <h3>Thông tin thành viên</h3>
                  <p>Thành viên từ: {customerProfile.memberSince}</p>
                  <p>Đơn hàng đã mua: {customerOrders.length}</p>
                  <button className="btn btn-primary full">Cập nhật hồ sơ</button>
                </div>
              </div>
            </div>
          )}

          {customerView === "orders" && (
            <div className="admin-panel">
              <div className="panel-header">
                <h2>Đơn hàng của bạn</h2>
              </div>
              <div className="table-card">
                <table>
                  <thead>
                    <tr>
                      <th>Mã đơn</th>
                      <th>Mã khách</th>
                      <th>Mã hàng</th>
                      <th>Tổng</th>
                      <th>Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerOrders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.customerCode}</td>
                        <td>{order.items}</td>
                        <td>{order.total}</td>
                        <td>{order.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {customerView === "wishlist" && (
            <div className="admin-panel">
              <div className="panel-header">
                <h2>Danh sách yêu thích</h2>
              </div>
              <div className="table-card">
                <table>
                  <thead>
                    <tr>
                      <th>Sản phẩm</th>
                      <th>SKU</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customerWishlist.map((item) => (
                      <tr key={item.sku}>
                        <td>{item.name}</td>
                        <td>{item.sku}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );

  const renderCatalogPage = () => (
    <div className="app-shell">
      <div className="topbar">
        <div className="page-container topbar-inner">
          <button className="topbar-btn">
            <MapPin className="icon-sm" /> Hệ thống cửa hàng
          </button>
          <div className="topbar-actions">
            <a href="tel:18001168" className="topbar-btn topbar-link">
              <Phone className="icon-sm accent" /> <span className="topbar-phone">1800 1168</span>
            </a>
            <button className="topbar-btn" onClick={() => setIsCartOpen(true)}>
              <ShoppingBag className="icon-sm" /> Giỏ hàng ({cartCount})
            </button>
            <button className="topbar-btn" onClick={() => { setCurrentView("home"); setIsAdminView(false); }}>Về trang chủ</button>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="page-container header-inner">
          <button className="logo" onClick={() => { setCurrentView("home"); setIsAdminView(false); }}>
            <div className="logo-box">L</div>
            <span className="logo-text">LUXE</span>
          </button>
          <div className="search-box">
            <div className="search-field">
              <Search className="search-icon" />
              <input type="text" placeholder="Tìm kiếm sản phẩm..." className="search-input" />
            </div>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="page-container">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">DANH MỤC</p>
              <h2 className="section-title">Tất cả sản phẩm</h2>
            </div>
          </div>
          <div className="catalog-controls">
            <div className="category-filters">
              {productGroups.map((group) => (
                <button
                  key={group.id}
                  className={`category-filter ${activeCategory === group.id ? "active" : ""}`}
                  onClick={() => handleCategoryChange(group.id)}
                >
                  {group.label}
                </button>
              ))}
            </div>
            <div className="catalog-actions">
              <button className="view-all-btn" onClick={() => setShowAllProducts((value) => !value)}>
                {showAllProducts ? "Hiển thị phân trang" : "Xem toàn bộ sản phẩm"}
              </button>
              <p className="catalog-results">Hiển thị {displayedProducts.length} / {filteredProducts.length} sản phẩm</p>
            </div>
          </div>
          <div className="catalog-grid">
            {displayedProducts.map((p) => (
              <article key={p.name} className="product-card">
                <div className="product-media">
                  <img src={p.img} alt={p.name} width={600} height={600} loading="lazy" className="product-image" />
                  {p.tag && <span className="product-tag">{p.tag.toUpperCase()}</span>}
                  <button aria-label="Yêu thích" className="favorite-btn">
                    <Heart className="icon-sm" />
                  </button>
                </div>
                <div className="product-info">
                  <h3 className="product-name">{p.name}</h3>
                  <div className="price-row">
                    <span className="price">{p.price}</span>
                    {p.old && <span className="old-price">{p.old}</span>}
                  </div>
                  <button className="add-to-cart-btn" onClick={() => handleAddToCart(p)}>Thêm vào giỏ hàng</button>
                </div>
              </article>
            ))}
          </div>
          {!showAllProducts && filteredProducts.length > pageSize && (
            <div className="catalog-pagination">
              <button className="pagination-btn" onClick={() => setCurrentPage((value) => Math.max(1, value - 1))} disabled={safePage === 1}>
                ← Trước
              </button>
              <span className="pagination-status">Trang {safePage} / {totalPages}</span>
              <button className="pagination-btn" onClick={() => setCurrentPage((value) => Math.min(totalPages, value + 1))} disabled={safePage === totalPages}>
                Sau →
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );

  const renderAdminView = () => (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="logo-box">L</div>
          <div>
            <h2>Admin</h2>
            <p>Quản trị bán hàng</p>
          </div>
                
        </div>

        <nav className="admin-nav">
          {adminSections.map((section) => (
            <button
              key={section.id}
              className={`admin-nav-item ${activePanel === section.id ? "active" : ""}`}
              onClick={() => setActivePanel(section.id)}
            >
              <span>{section.label}</span>
              <small>{section.desc}</small>
            </button>
          ))}
        </nav>
          <button className="btn btn-secondary admin-back" onClick={() => setIsAdminView(false)}>
          ← Quay lại cửa hàng
        </button>
  
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <div>
            <p className="section-eyebrow">BẢNG ĐIỀU KHIỂN</p>
            <h1>Quản lý vận hành</h1>
          </div>
          <button className="btn btn-primary">Xuất báo cáo</button>
        </div>

        <section className="admin-summary-grid">
          <div className="summary-card">
            <p>Doanh thu hôm nay</p>
            <h3>128.760.000₫</h3>
          </div>
          <div className="summary-card">
            <p>Đơn chờ xử lý</p>
            <h3>12</h3>
          </div>
          <div className="summary-card">
            <p>Khách hàng mới</p>
            <h3>48</h3>
          </div>
          <div className="summary-card">
            <p>Giá vàng 24K</p>
            <h3>4.090.000₫</h3>
          </div>
        </section>

        {activePanel === "products" && (
          <section className="admin-panel">
            <div className="panel-header">
              <h2>Quản lý sản phẩm</h2>
              <button className="btn btn-primary" onClick={() => setShowProductForm((prev) => !prev)}>
                {showProductForm ? "Đóng form" : "+ Thêm sản phẩm"}
              </button>
            </div>
            {showProductForm && (
              <form className="form-grid admin-form" onSubmit={handleCreateProduct}>
                <div className="form-group">
                  <label>Tên sản phẩm</label>
                  <input
                    type="text"
                    value={newProduct.name}
                    onChange={(event) => setNewProduct((prev) => ({ ...prev, name: event.target.value }))}
                    placeholder="Nhập tên sản phẩm"
                  />
                </div>
                <div className="form-group">
                  <label>SKU</label>
                  <input
                    type="text"
                    value={newProduct.sku}
                    onChange={(event) => setNewProduct((prev) => ({ ...prev, sku: event.target.value }))}
                    placeholder="Ví dụ: NK-021"
                  />
                </div>
                <div className="form-group">
                  <label>Danh mục</label>
                  <select
                    value={newProduct.category}
                    onChange={(event) => setNewProduct((prev) => ({ ...prev, category: event.target.value }))}
                  >
                    {productCategories.map((category) => (
                      <option key={category.id} value={category.id}>{category.label}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Giá bán</label>
                  <input
                    type="text"
                    value={newProduct.price}
                    onChange={(event) => setNewProduct((prev) => ({ ...prev, price: event.target.value }))}
                    placeholder="Ví dụ: 28.500.000₫"
                  />
                </div>
                <div className="form-group">
                  <label>Hình ảnh</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProductImageChange}
                  />
                  {newProduct.img && (
                    <img src={newProduct.img} alt="Preview" className="image-preview" />
                  )}
                </div>
                <div className="form-group">
                  <label>Tồn kho</label>
                  <input
                    type="number"
                    value={newProduct.stock}
                    onChange={(event) => setNewProduct((prev) => ({ ...prev, stock: Number(event.target.value) }))}
                    min="0"
                  />
                </div>
                <div className="form-group submit-group">
                  <button type="submit" className="btn btn-primary full">{editingProductId ? "Cập nhật sản phẩm" : "Lưu sản phẩm"}</button>
                </div>
              </form>
            )}
            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Ảnh</th>
                    <th>Sản phẩm</th>
                    <th>SKU</th>
                    <th>Tồn kho</th>
                    <th>Giá bán</th>
                    <th>Trạng thái</th>
                    <th>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {inventoryItems.map((item) => (
                    <tr key={item.sku}>
                      <td>
                        <img src={item.img} alt={item.name} className="product-table-image" />
                      </td>
                      <td>{item.name}</td>
                      <td>{item.sku}</td>
                      <td>{item.stock}</td>
                      <td>{item.price}</td>
                      <td><span className="status-pill">{item.status}</span></td>
                      <td>
                        <button className="btn btn-secondary btn-small" type="button" onClick={() => handleEditProduct(item)}>Sửa</button>
                        <button className="btn btn-secondary btn-small btn-danger" type="button" onClick={() => handleDeleteProduct(item.id)}>Xóa</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activePanel === "cart" && (
          <section className="admin-panel">
            <div className="panel-header">
              <h2>Giỏ hàng đang chờ</h2>
              <button className="btn btn-secondary">Gửi khuyến mãi</button>
            </div>
            <div className="cart-layout">
              <div className="table-card">
                <table>
                  <thead>
                    <tr>
                      <th>Sản phẩm</th>
                      <th>SL</th>
                      <th>Giá</th>
                      <th>Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item.name}>
                        <td>{item.name}</td>
                        <td>{item.qty}</td>
                        <td>{item.price}</td>
                        <td>{item.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="summary-card wide">
                <h3>Tóm tắt giỏ hàng</h3>
                <p>Tiền hàng: 54.100.000₫</p>
                <p>Phí vận chuyển: 0₫</p>
                <p>Giảm giá: 2.000.000₫</p>
                <strong>Thanh toán: 52.100.000₫</strong>
                <button className="btn btn-primary full">Đặt hàng ngay</button>
              </div>
            </div>
          </section>
        )}

        {activePanel === "orders" && (
          <section className="admin-panel">
            <div className="panel-header">
              <h2>Đặt hàng</h2>
              <button className="btn btn-primary" onClick={() => setShowOrderForm((prev) => !prev)}>
                {showOrderForm ? "Đóng form" : "Tạo đơn mới"}
              </button>
            </div>
            {showOrderForm && (
              <form className="form-grid" onSubmit={handleCreateOrder}>
                <div className="table-card">
                  <h3>Thông tin đơn hàng</h3>
                  <div className="form-group">
                    <label>Mã đơn</label>
                    <input
                      type="text"
                      value={newOrder.id}
                      onChange={(event) => setNewOrder((prev) => ({ ...prev, id: event.target.value }))}
                      placeholder="OD-2048"
                    />
                  </div>
                  <div className="form-group">
                    <label>Khách hàng</label>
                    <input
                      type="text"
                      value={newOrder.customer}
                      onChange={(event) => setNewOrder((prev) => ({ ...prev, customer: event.target.value }))}
                      placeholder="Nhập tên khách hàng"
                    />
                  </div>
                  <div className="form-group">
                    <label>Mã khách</label>
                    <input
                      type="text"
                      value={newOrder.customerCode}
                      onChange={(event) => setNewOrder((prev) => ({ ...prev, customerCode: event.target.value }))}
                      placeholder="KH-101"
                    />
                  </div>
                  <div className="form-group">
                    <label>Địa chỉ giao</label>
                    <input
                      type="text"
                      value={newOrder.address}
                      onChange={(event) => setNewOrder((prev) => ({ ...prev, address: event.target.value }))}
                      placeholder="Số nhà, đường, quận"
                    />
                  </div>
                  <div className="form-group">
                    <label>Sản phẩm</label>
                    <input
                      type="text"
                      value={newOrder.items}
                      onChange={(event) => setNewOrder((prev) => ({ ...prev, items: event.target.value }))}
                      placeholder="NK-001, DC-002"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phương thức</label>
                    <select
                      value={newOrder.method}
                      onChange={(event) => setNewOrder((prev) => ({ ...prev, method: event.target.value }))}
                    >
                      <option value="COD">COD</option>
                      <option value="Chuyển khoản">Chuyển khoản</option>
                      <option value="VNPAY">VNPAY</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Tổng</label>
                    <input
                      type="text"
                      value={newOrder.total}
                      onChange={(event) => setNewOrder((prev) => ({ ...prev, total: event.target.value }))}
                      placeholder="57.900.000₫"
                    />
                  </div>
                  <div className="form-group">
                    <label>Trạng thái</label>
                    <select
                      value={newOrder.status}
                      onChange={(event) => setNewOrder((prev) => ({ ...prev, status: event.target.value }))}
                    >
                      <option value="Chờ xác nhận">Chờ xác nhận</option>
                      <option value="Đang giao">Đang giao</option>
                      <option value="Hoàn tất">Hoàn tất</option>
                    </select>
                  </div>
                  <div className="form-group submit-group">
                    <button type="submit" className="btn btn-primary full">Lưu đơn hàng</button>
                  </div>
                </div>
                <div className="summary-card wide">
                  <h3>Đơn hàng preview</h3>
                  <p>{newOrder.items || "Nhẫn Kim Cương 18K x1"}</p>
                  <p>{newOrder.method ? `Phương thức: ${newOrder.method}` : "Phương thức: COD"}</p>
                  <p>{newOrder.address ? `Giao tới: ${newOrder.address}` : "Giao tới: Số nhà, đường, quận"}</p>
                  <strong>Tổng: {newOrder.total || "57.900.000₫"}</strong>
                  <button type="submit" className="btn btn-primary full">Xác nhận đặt hàng</button>
                </div>
              </form>
            )}
            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Mã đơn</th>
                    <th>Mã khách</th>
                    <th>Khách hàng</th>
                    <th>Mã hàng</th>
                    <th>Tổng</th>
                    <th>Phương thức</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {orderRows.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.customerCode}</td>
                      <td>{item.customer}</td>
                      <td>{item.items}</td>
                      <td>{item.total}</td>
                      <td>{item.method}</td>
                      <td>{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        {activePanel === "transactions" && (
          <section className="admin-panel">
            <div className="panel-header">
              <h2>Lịch sử giao dịch</h2>
              <button className="btn btn-secondary">Lọc theo ngày</button>
            </div>
            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Mã giao dịch</th>
                    <th>Khách hàng</th>
                    <th>Đơn hàng</th>
                    <th>Phương thức</th>
                    <th>Số tiền</th>
                    <th>Thời gian</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.customer}</td>
                      <td>{item.order}</td>
                      <td>{item.method}</td>
                      <td>{item.amount}</td>
                      <td>{item.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activePanel === "customers" && (
          <section className="admin-panel">
            <div className="panel-header">
              <h2>Quản lý khách hàng</h2>
              <button className="btn btn-primary" onClick={() => setShowCustomerForm((prev) => !prev)}>
                {showCustomerForm ? "Đóng form" : "+ Thêm khách hàng"}
              </button>
            </div>
            {showCustomerForm && (
              <form className="form-grid admin-form" onSubmit={handleCreateCustomer}>
                <div className="form-group">
                  <label>Tên khách hàng</label>
                  <input
                    type="text"
                    value={newCustomer.name}
                    onChange={(event) => setNewCustomer((prev) => ({ ...prev, name: event.target.value }))}
                    placeholder="Nhập tên khách hàng"
                  />
                </div>
                <div className="form-group">
                  <label>Điện thoại</label>
                  <input
                    type="text"
                    value={newCustomer.phone}
                    onChange={(event) => setNewCustomer((prev) => ({ ...prev, phone: event.target.value }))}
                    placeholder="0909 123 456"
                  />
                </div>
                <div className="form-group">
                  <label>Hạng</label>
                  <input
                    type="text"
                    value={newCustomer.tier}
                    onChange={(event) => setNewCustomer((prev) => ({ ...prev, tier: event.target.value }))}
                    placeholder="Thành viên"
                  />
                </div>
                <div className="form-group">
                  <label>Số đơn</label>
                  <input
                    type="number"
                    value={newCustomer.orders}
                    onChange={(event) => setNewCustomer((prev) => ({ ...prev, orders: Number(event.target.value) }))}
                    min="0"
                  />
                </div>
                <div className="form-group submit-group">
                  <button type="submit" className="btn btn-primary full">Lưu khách hàng</button>
                </div>
              </form>
            )}
            <div className="table-card">
              <table>
                <thead>
                  <tr>
                    <th>Khách hàng</th>
                    <th>Điện thoại</th>
                    <th>Hạng</th>
                    <th>Số đơn</th>
                  </tr>
                </thead>
                <tbody>
                  {customerRows.map((item) => (
                    <tr key={item.phone}>
                      <td>{item.name}</td>
                      <td>{item.phone}</td>
                      <td>{item.tier}</td>
                      <td>{item.orders}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {activePanel === "gold" && (
          <section className="admin-panel">
            <div className="panel-header">
              <h2>Điều chỉnh giá vàng</h2>
              <button className="btn btn-primary">Cập nhật</button>
            </div>
            <div className="form-grid">
              <div className="table-card">
                <table>
                  <thead>
                    <tr>
                      <th>Loại vàng</th>
                      <th>Mua vào</th>
                      <th>Bán ra</th>
                    </tr>
                  </thead>
                  <tbody>
                    {goldRates.map((item) => (
                      <tr key={item.name}>
                        <td>{item.name}</td>
                        <td>{item.buy}</td>
                        <td>{item.sell}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="summary-card wide">
                <h3>Thay đổi nhanh</h3>
                <div className="form-group">
                  <label>Loại vàng</label>
                  <input type="text" value="Vàng 24K" readOnly />
                </div>
                <div className="form-group">
                  <label>Giá bán mới</label>
                  <input type="text" placeholder="4.100.000₫" />
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );

  if (isAdminView) {
    return (
      <>
        {renderAdminView()}
        {renderCartSidebar()}
      </>
    );
  }

  if (currentView === "customer") {
    return (
      <>
        {renderCustomerPage()}
        {renderCartSidebar()}
      </>
    );
  }

  if (currentView === "catalog") {
    return (
      <>
        {renderCatalogPage()}
        {renderCartSidebar()}
      </>
    );
  }

  if (["privacy", "terms", "payment", "shipping", "care", "about", "stores"].includes(currentView)) {
    return (
      <>
        {renderStaticPage()}
        {renderCartSidebar()}
      </>
    );
  }

  return (
    <>
      {renderHomePage()}
      {renderCartSidebar()}
    </>
  );
}

export default App;
