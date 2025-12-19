import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Search, 
  ShoppingCart, 
  Settings, 
  User, 
  X, 
  ChevronRight, 
  ChevronLeft,
  Recycle, 
  Leaf, 
  Star,
  CheckCircle,
  ArrowRight,
  ShoppingBag,
  Coins,
  CheckSquare,
  Square
} from 'lucide-react';

// --- Mock Data: 產品資料 (維持高畫質 Prompt) ---
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "紅妍超導循環肌活露 (輕量版)",
    desc: "資生堂小紅瓶 50ml。強健肌膚防禦力，適合旅行或日常輕保養。",
    price: 680, 
    category: "精華液",
    image: "https://image.pollinations.ai/prompt/Shiseido%20Ultimune%20red%20glass%20bottle%20serum%2050ml%20luxury%20product%20photography%208k%20resolution%20studio%20lighting%20white%20background%20hyper-realistic%20sharp%20focus?width=600&height=600&nologo=true",
    esgTag: "減塑 40%"
  },
  {
    id: 2,
    name: "百優精純乳霜 (環保補充罐)",
    desc: "全能抗老乳霜 50ml。環保單一材質補充罐，需搭配專用外殼或單獨使用。",
    price: 850, 
    category: "乳霜",
    image: "https://image.pollinations.ai/prompt/Shiseido%20Bio%20Performance%20cream%20silver%20metallic%20jar%2050ml%20luxury%20skincare%20product%20photography%208k%20studio%20lighting%20white%20background%20clean?width=600&height=600&nologo=true",
    esgTag: "可回收材質"
  },
  {
    id: 3,
    name: "激抗痕亮采緊緻霜 (輕量版)",
    desc: "緊緻輪廓，改善暗沉。60ml 輕量瓶身設計。",
    price: 720, 
    category: "抗老",
    image: "https://image.pollinations.ai/prompt/Shiseido%20Vital%20Perfection%20cream%20jar%20gold%20and%20purple%20gradient%20glass%2060ml%20luxury%20product%20photography%208k%20sharp%20focus%20white%20background?width=600&height=600&nologo=true",
    esgTag: "FSC認證紙盒"
  },
  {
    id: 4,
    name: "極上御藏柔膚露 (旅行瓶)",
    desc: "頂級保養入門，賦予肌膚奢華光澤。75ml 旅行友善包裝。",
    price: 580, 
    category: "化妝水",
    image: "https://image.pollinations.ai/prompt/Shiseido%20Future%20Solution%20LX%20black%20and%20gold%20curved%20bottle%2075ml%20luxury%20product%20photography%208k%20studio%20lighting%20white%20background%20glossy?width=600&height=600&nologo=true",
    esgTag: "生物可分解"
  }
];

// --- Survey Question Data (全新問卷結構) ---
const SURVEY_QUESTIONS = [
  // Section 1
  {
    id: 'q1',
    section: '第一部分：基本膚質與困擾',
    question: '1. 您認為您的膚質屬於哪一種類型？',
    type: 'single',
    options: [
      '乾性肌膚 (全臉常感到緊繃、乾燥、甚至脫皮)',
      '油性肌膚 (全臉容易出油，毛孔較明顯，易脫妝)',
      '混合性肌膚 (T字部位油，兩頰乾或中性)',
      '中性肌膚 (水油平衡，狀態穩定)',
      '敏感性肌膚 (容易泛紅、發癢、刺痛或受刺激)'
    ]
  },
  {
    id: 'q2',
    section: '第一部分：基本膚質與困擾',
    question: '2. 您目前最想改善的肌膚問題是什麼？ (可複選)',
    type: 'multi',
    options: [
      '乾燥缺水 / 粗糙脫皮',
      '粉刺 / 痘痘 / 痘印',
      '毛孔粗大 / 黑頭',
      '膚色暗沉 / 蠟黃 / 色斑',
      '細紋 / 鬆弛 / 抗老化',
      '泛紅 / 敏感不適'
    ]
  },
  // Section 2
  {
    id: 'q3',
    section: '第二部分：上妝與卸妝習慣',
    question: '3. 您平時的上妝頻率與習慣是？',
    type: 'single',
    options: [
      '全妝派：幾乎每天都上底妝、眼妝、唇妝',
      '淡妝派：平日以上防曬、隔離霜、BB/CC霜為主',
      '防曬派：只擦無色的防曬乳，不使用其他彩妝',
      '素顏派：平日完全不化妝，也不擦防曬產品 (跳至第7題)'
    ],
    // Logic: Option Index 3 (素顏派) triggers jump
  },
  {
    id: 'q4',
    section: '第二部分：上妝與卸妝習慣',
    question: '4. (承上題) 您使用的產品中，是否包含「防水」或「持久型」產品？',
    type: 'single',
    options: [
      '是，常使用防水睫毛膏、眼線液或持久型染唇釉',
      '偶爾，視天氣或場合而定',
      '否，多半使用溫水可卸或容易卸除的彩妝'
    ]
  },
  {
    id: 'q5',
    section: '第二部分：上妝與卸妝習慣',
    question: '5. 您目前習慣（或喜歡）使用哪種類型的卸妝產品？',
    type: 'single',
    options: [
      '卸妝油/卸妝膏：喜歡溶解速度快',
      '卸妝水：喜歡清爽不黏膩',
      '卸妝乳/卸妝凝露：喜歡溫和舒適',
      '洗卸合一：喜歡方便快速',
      '卸妝濕巾：追求極致方便'
    ]
  },
  {
    id: 'q6',
    section: '第二部分：上妝與卸妝習慣',
    question: '6. 您在卸妝時最常遇到的困擾是什麼？',
    type: 'single',
    options: [
      '卸不乾淨：眼妝或唇妝常有殘留',
      '致痘/粉刺：感覺卸妝產品太油或堵塞毛孔',
      '刺激/乾澀：卸完妝後皮膚泛紅、刺痛或緊繃',
      '燻眼/糊眼：卸眼妝時眼睛不舒服',
      '沒有困擾'
    ]
  },
  // Section 3
  {
    id: 'q7',
    section: '第三部分：潔面習慣',
    question: '7. 卸妝後（或沒化妝時），您平時的洗臉頻率是？',
    type: 'single',
    options: [
      '僅晚上使用潔面產品',
      '早晚各一次',
      '一天多次 (超過兩次)',
      '早上只用清水，晚上才用潔面產品'
    ]
  },
  {
    id: 'q8',
    section: '第三部分：潔面習慣',
    question: '8. 您偏好哪種質地的潔面產品？',
    type: 'single',
    options: [
      '豐富泡沫型 (洗面乳、潔顏慕斯)',
      '溫和乳液/凝膠型 (無泡或低泡)',
      '潔顏粉 (深層清潔)',
      '沒有特定偏好'
    ]
  },
  {
    id: 'q9',
    section: '第三部分：潔面習慣',
    question: '9. 洗完臉後，您最希望肌膚呈現什麼樣的觸感？',
    type: 'single',
    options: [
      '極度清爽 (Squeaky clean)',
      '保濕柔嫩 (乾淨但不緊繃)',
      '滋潤滑順 (留有保濕膜感)'
    ]
  },
  // Section 4
  {
    id: 'q10',
    section: '第四部分：護膚習慣與偏好',
    question: '10. 您目前的日常護膚步驟通常包含哪些？',
    type: 'single',
    options: [
      '僅洗臉，偶爾擦一點東西',
      '洗臉 + 化妝水/乳液',
      '洗臉 + 化妝水 + 精華液 + 乳液/乳霜',
      '上述步驟 + 眼霜 + 面膜/油類保養'
    ]
  },
  {
    id: 'q11',
    section: '第四部分：護膚習慣與偏好',
    question: '11. 關於「面霜/乳液」，您最喜歡哪種質地與滋潤度？',
    type: 'single',
    options: [
      '清爽凝膠/凍狀 (Gel)',
      '輕盈乳液 (Lotion)',
      '滋潤乳霜 (Cream)',
      '豐潤護理油/膏 (Oil/Balm)'
    ]
  },
  {
    id: 'q12',
    section: '第四部分：護膚習慣與偏好',
    question: '12. 您在挑選護膚品時，對於「香味」的偏好是？',
    type: 'single',
    options: [
      '無香味 / 原料味',
      '淡淡清香 (不持久)',
      '草本/木質調 (SPA療癒感)',
      '濃郁香氣 (持香度高)'
    ]
  },
  {
    id: 'q13',
    section: '第四部分：護膚習慣與偏好',
    question: '13. 早上與晚上的護膚習慣是否有區別？',
    type: 'single',
    options: [
      '無區別：早晚用一樣的產品',
      '有區別：早清爽防曬，晚滋潤修護'
    ]
  },
  // Section 5
  {
    id: 'q14',
    section: '第五部分：預算範圍',
    question: '14. 您對於單件核心護膚品 (如精華液) 的預算範圍？',
    type: 'single',
    options: [
      '500元以下',
      '500 - 1500元',
      '1500 - 3000元',
      '3000元以上'
    ]
  }
];

const App = () => {
  // --- State Management ---
  const [currentView, setCurrentView] = useState('home'); 
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSurveyPrompt, setShowSurveyPrompt] = useState(false);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [userPoints, setUserPoints] = useState(0); 
  
  // Checkout States
  const [isRecycling, setIsRecycling] = useState(false);
  const [isUsingPoints, setIsUsingPoints] = useState(false); 
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  // --- Handlers ---
  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setUserPoints(120); 
    setShowLoginModal(false);
    setTimeout(() => {
      setShowSurveyPrompt(true);
    }, 800);
  };

  const handleStartSurvey = () => {
    setShowSurveyPrompt(false);
    setCurrentView('survey'); 
  };

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? {...item, qty: item.qty + 1} : item));
    } else {
      setCart([...cart, {...product, qty: 1}]);
    }
    const toast = document.createElement('div');
    toast.textContent = "已加入購物車";
    toast.className = "fixed top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-full text-sm z-[80] animate-bounce shadow-lg";
    document.body.appendChild(toast);
    setTimeout(() => document.body.removeChild(toast), 1500);
  };

  const handleDirectBuy = (product) => {
    addToCart(product);
    setCurrentView('cart');
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    if (isUsingPoints) {
      setUserPoints(prev => Math.max(0, prev - 50)); 
    }
    setCheckoutComplete(true);
    setCart([]); 
  };

  const goToProduct = (product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
  };

  // --- Components (Views) ---

  // 1. Home View
  const HomeView = () => (
    <div className="pb-24 animate-fade-in">
      <div className="relative bg-gradient-to-r from-rose-900 to-rose-700 h-64 flex flex-col justify-center items-center text-white p-6 text-center">
        <h1 className="text-3xl font-serif font-bold mb-2 tracking-widest">SHISEIDO</h1>
        <p className="text-sm font-light tracking-wide mb-4">BEAUTY INNOVATIONS FOR A BETTER WORLD</p>
        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
          <Leaf size={16} className="text-green-300" />
          <span className="text-xs">加入小包裝 ESG 計畫，回收賺紅利</span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">精選小包裝 (50-100ml)</h2>
          <span className="text-xs text-rose-600 font-medium cursor-pointer">查看全部</span>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {MOCK_PRODUCTS.map(product => (
            <div key={product.id} onClick={() => goToProduct(product)} 
                 className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer 
                            transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-rose-200 group">
              <div className="aspect-square bg-white relative flex items-center justify-center overflow-hidden p-2">
                 <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                 />
                 <div className="absolute top-2 right-2 bg-green-100/90 backdrop-blur-sm text-green-700 text-[10px] px-2 py-0.5 rounded-full font-medium shadow-sm">
                   {product.esgTag}
                 </div>
              </div>
              <div className="p-3">
                <h3 className="font-medium text-gray-800 text-sm line-clamp-1">{product.name}</h3>
                <p className="text-xs text-gray-500 mt-1 mb-2 line-clamp-2">{product.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="text-rose-700 font-bold text-sm">NT$ {product.price}</span>
                  <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-rose-100 group-hover:text-rose-600 transition-colors">
                    <span className="text-xs">+</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // 2. Search View
  const SearchView = () => {
    const filtered = MOCK_PRODUCTS.filter(p => p.name.includes(searchQuery) || p.category.includes(searchQuery));
    return (
      <div className="p-6 pb-24 animate-fade-in">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">探索產品</h2>
        <div className="relative mb-6">
          <input 
            type="text" 
            placeholder="搜尋精華液、乳霜..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-100 border-none rounded-2xl py-3 pl-10 pr-4 text-gray-700 focus:ring-2 focus:ring-rose-200 focus:bg-white transition-all outline-none"
          />
          <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-wider">搜尋結果</h3>
          <div className="space-y-4">
            {filtered.length > 0 ? filtered.map(product => (
              <div key={product.id} onClick={() => goToProduct(product)} className="flex gap-4 p-3 bg-white rounded-xl shadow-sm border border-gray-50 cursor-pointer hover:shadow-md transition-shadow">
                <div className="w-20 h-20 bg-white rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center p-1 border border-gray-100">
                    <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <h4 className="font-medium text-gray-800">{product.name}</h4>
                  <p className="text-xs text-gray-500 mb-2">{product.category}</p>
                  <span className="text-rose-600 font-bold text-sm">NT$ {product.price}</span>
                </div>
              </div>
            )) : (
              <div className="text-center text-gray-400 mt-10">找不到相關產品</div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // 3. Cart View
  const CartView = () => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const pointsDiscount = (isUsingPoints && userPoints >= 50) ? 50 : 0; 
    const finalTotal = subtotal - pointsDiscount;

    if (checkoutComplete) {
      return (
        <div className="h-screen flex flex-col items-center justify-center p-6 text-center pb-24 animate-fade-in">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">訂購成功！</h2>
          <p className="text-gray-500 mb-6">感謝您支持資生堂 ESG 計畫。</p>
          {isRecycling && (
            <div className="bg-rose-50 text-rose-700 px-4 py-4 rounded-xl text-sm mb-6 text-left shadow-sm">
              <p className="font-bold mb-1 flex items-center gap-2">
                <Recycle size={16} /> 回收提醒
              </p>
              <p className="mb-2">物流人員將於配送時一併收取您的舊瓶。</p>
              <p className="text-xs opacity-80">回收確認後，<span className="font-bold">50 點紅利</span> 將自動匯入您的帳戶，可折抵下次消費。</p>
            </div>
          )}
          <button onClick={() => {setCheckoutComplete(false); setCurrentView('home')}} className="bg-gray-900 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all">
            回到首頁
          </button>
        </div>
      );
    }

    return (
      <div className="p-6 pb-96 min-h-screen bg-gray-50 animate-fade-in">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">我的購物車</h2>
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <ShoppingCart size={48} className="mb-4 opacity-50" />
            <p>購物車是空的</p>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-8">
              {cart.map(item => (
                <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm flex items-center gap-4">
                   <div className="w-16 h-16 bg-white rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center p-1 border border-gray-100">
                       <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                   </div>
                   <div className="flex-1">
                     <h4 className="font-medium text-gray-800 text-sm">{item.name}</h4>
                     <p className="text-xs text-gray-500">數量: {item.qty}</p>
                   </div>
                   <span className="font-bold text-gray-800">NT$ {item.price * item.qty}</span>
                </div>
              ))}
            </div>
            {isLoggedIn && userPoints > 0 && (
              <div className="bg-white border border-gray-100 rounded-xl p-4 mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                    <Coins size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm">紅利折抵</h3>
                    <p className="text-xs text-gray-500">現有 {userPoints} 點 (可折抵 NT$ 50)</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={isUsingPoints} onChange={() => setIsUsingPoints(!isUsingPoints)} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-600"></div>
                </label>
              </div>
            )}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-xl p-5 mb-4">
              <div className="flex items-start gap-3">
                <Recycle className="text-green-600 mt-1 flex-shrink-0" size={24} />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 text-sm mb-1">資生堂空瓶回收計畫</h3>
                  <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                    物流配送時將順便回收您的舊瓶。
                    <br/>
                    <span className="font-bold text-green-700">回收確認後將獲得 50 點紅利，點數可用來折抵下一次的消費。</span>
                  </p>
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${isRecycling ? 'bg-green-600 border-green-600' : 'bg-white border-gray-300'}`}>
                      {isRecycling && <CheckCircle size={14} className="text-white" />}
                    </div>
                    <input type="checkbox" className="hidden" checked={isRecycling} onChange={() => setIsRecycling(!isRecycling)} />
                    <span className={`text-sm font-medium ${isRecycling ? 'text-green-700' : 'text-gray-500'}`}>
                      是的，我要申請回收舊瓶
                    </span>
                  </label>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)] fixed bottom-24 left-0 right-0 z-10">
              <div className="flex justify-between mb-2 text-sm">
                <span className="text-gray-500">小計</span>
                <span className="text-gray-800">NT$ {subtotal}</span>
              </div>
              {isUsingPoints && (
                 <div className="flex justify-between mb-2 text-sm animate-fade-in">
                  <span className="text-rose-600 flex items-center gap-1"><Coins size={12}/> 紅利折抵</span>
                  <span className="text-rose-600">- NT$ {pointsDiscount}</span>
                </div>
              )}
              {isRecycling && (
                <div className="flex justify-between mb-2 text-sm animate-fade-in">
                  <span className="text-green-600 flex items-center gap-1"><Recycle size={12}/> 預計獲得點數</span>
                  <span className="text-green-600 font-bold">+ 50 P</span>
                </div>
              )}
              <div className="flex justify-between mb-6 text-lg font-bold border-t border-gray-100 pt-3 mt-2">
                <span className="text-gray-800">總金額</span>
                <span className="text-rose-700">NT$ {finalTotal}</span>
              </div>
              <button onClick={handleCheckout} className="w-full bg-rose-700 text-white py-4 rounded-full font-medium shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2">
                前往結帳 <ArrowRight size={18} />
              </button>
            </div>
          </>
        )}
      </div>
    );
  };

  // 4. Settings View
  const SettingsView = () => (
    <div className="p-6 pb-24 animate-fade-in bg-gray-50 min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center text-2xl overflow-hidden border-2 border-white shadow-md">
           {isLoggedIn ? '王' : <User className="text-white" />}
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">{isLoggedIn ? '王小美' : '訪客'}</h2>
          <p className="text-sm text-gray-500">{isLoggedIn ? '銀卡會員' : '請先登入'}</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
        <div className="p-4 border-b border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <Coins size={18} className="text-yellow-500"/>
             <span className="text-gray-700">我的紅利點數</span>
          </div>
          <span className="font-bold text-rose-600">{userPoints} 點</span>
        </div>
        <div className="p-4 border-b border-gray-50 flex items-center justify-between">
          <span className="text-gray-700">肌膚檢測紀錄</span>
          <ChevronRight size={16} className="text-gray-400" />
        </div>
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-gray-700">ESG 環保貢獻</span>
            <span className="bg-green-100 text-green-700 text-[10px] px-2 rounded-full">Level 2</span>
          </div>
          <ChevronRight size={16} className="text-gray-400" />
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 flex items-center justify-between text-rose-600 cursor-pointer" onClick={() => {setIsLoggedIn(false); setUserPoints(0);}}>
          <span>登出</span>
        </div>
      </div>
    </div>
  );

  // 5. Product Detail View
  const ProductDetailView = () => {
    if (!selectedProduct) return null;
    return (
      <div className="bg-white min-h-screen pb-24 animate-slide-up z-20 absolute top-0 left-0 w-full pt-14 flex flex-col">
        <div className="absolute top-14 w-full p-4 flex justify-between z-30 pointer-events-none">
           <div className="w-10 h-10"></div>
           <button className="w-10 h-10 rounded-full bg-white/80 backdrop-blur shadow-sm flex items-center justify-center pointer-events-auto hover:bg-white transition-colors">
            <Star size={20} className="text-gray-400" />
          </button>
        </div>
        <div className="flex-1 flex flex-col md:flex-row gap-6 p-6 overflow-y-auto">
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto md:h-96 bg-white rounded-3xl flex items-center justify-center relative flex-shrink-0 overflow-hidden border border-gray-50">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-contain p-4" />
                <div className="absolute bottom-4 left-4 bg-green-600/90 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">
                    {selectedProduct.esgTag}
                </div>
            </div>
            <div className="flex-1 flex flex-col">
                <div className="flex-1">
                    <p className="text-rose-600 text-xs font-bold uppercase tracking-wider mb-2">{selectedProduct.category}</p>
                    <h1 className="text-2xl font-serif font-bold text-gray-900 mb-3 leading-tight">{selectedProduct.name}</h1>
                    <p className="text-2xl font-bold text-gray-900 mb-6">NT$ {selectedProduct.price}</p>
                    <div className="bg-gray-50 p-4 rounded-xl mb-6">
                        <p className="text-gray-600 text-sm leading-relaxed">
                            {selectedProduct.desc}
                        </p>
                        <div className="mt-3 flex items-start gap-2">
                             <Leaf size={14} className="text-green-600 mt-0.5 flex-shrink-0" />
                             <p className="text-xs text-green-700">此包裝減少 40% 塑料，瓶身 100% 可回收。</p>
                        </div>
                    </div>
                </div>
                <div className="space-y-3 mt-auto pt-4 pb-20 md:pb-0">
                    <button onClick={() => addToCart(selectedProduct)} className="w-full bg-white border-2 border-gray-900 text-gray-900 py-3.5 rounded-full font-bold shadow-sm active:scale-95 transition-all flex items-center justify-center gap-2 hover:bg-gray-50">
                        <ShoppingBag size={18} />
                        加入購物車
                    </button>
                    <button onClick={() => handleDirectBuy(selectedProduct)} className="w-full bg-rose-700 text-white py-4 rounded-full font-bold shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 hover:bg-rose-800">
                        直接購買
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
      </div>
    );
  };

  // 6. Survey View (NEW: Wizard Style)
  const SurveyView = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});

    const handleSelect = (questionId, option, type) => {
      if (type === 'single') {
        setAnswers({ ...answers, [questionId]: option });
      } else {
        // Multi select logic
        const currentList = answers[questionId] || [];
        if (currentList.includes(option)) {
          setAnswers({ ...answers, [questionId]: currentList.filter(item => item !== option) });
        } else {
          setAnswers({ ...answers, [questionId]: [...currentList, option] });
        }
      }
    };

    const handleNext = () => {
      const currentQ = SURVEY_QUESTIONS[currentStep];
      // Check if answered
      if (!answers[currentQ.id] || (Array.isArray(answers[currentQ.id]) && answers[currentQ.id].length === 0)) {
        alert("請選擇一個選項");
        return;
      }

      // Logic Jump: Q3 (id: q3) -> option index 3 ('素顏派') -> Skip to Q7 (index 6 in array)
      if (currentQ.id === 'q3' && answers['q3'].includes('素顏派')) {
         // Jump to Q7 (index 6)
         setCurrentStep(6);
         return;
      }

      if (currentStep < SURVEY_QUESTIONS.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        // Submit
        alert("檢測完成！分析結果：建議使用「紅妍超導循環肌活露」加強保濕與修護。");
        setCurrentView('home');
      }
    };

    const handlePrev = () => {
      if (currentStep > 0) {
        // Logic Jump Back: If we are at Q7 (index 6) and Q3 answer was '素顏派', go back to Q3 (index 2)
        if (currentStep === 6 && answers['q3'] && answers['q3'].includes('素顏派')) {
          setCurrentStep(2);
          return;
        }
        setCurrentStep(currentStep - 1);
      }
    };

    const currentQ = SURVEY_QUESTIONS[currentStep];
    const progress = ((currentStep + 1) / SURVEY_QUESTIONS.length) * 100;

    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col animate-slide-up pt-14 pb-24">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <button onClick={() => setCurrentView('home')} className="text-gray-400 hover:text-gray-600">
               <X size={24} />
             </button>
             <span className="font-bold text-gray-800">肌膚檢測</span>
          </div>
          <span className="text-xs font-medium text-rose-600 bg-rose-50 px-3 py-1 rounded-full">
            {currentStep + 1} / {SURVEY_QUESTIONS.length}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-1 bg-gray-100">
          <div 
            className="h-full bg-rose-600 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col">
          <div className="mb-6">
            <span className="text-xs font-bold tracking-wider text-rose-600 uppercase mb-2 block">
              {currentQ.section}
            </span>
            <h3 className="text-xl font-serif font-bold text-gray-900 leading-snug">
              {currentQ.question}
            </h3>
          </div>

          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              const isSelected = currentQ.type === 'single' 
                ? answers[currentQ.id] === option
                : (answers[currentQ.id] || []).includes(option);

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(currentQ.id, option, currentQ.type)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3
                    ${isSelected 
                      ? 'border-rose-600 bg-rose-50 text-rose-800' 
                      : 'border-gray-100 text-gray-600 hover:border-gray-200'
                    }`}
                >
                  <div className={`mt-0.5 flex-shrink-0 ${isSelected ? 'text-rose-600' : 'text-gray-300'}`}>
                    {currentQ.type === 'single' 
                      ? (isSelected ? <CheckCircle size={20} /> : <div className="w-5 h-5 rounded-full border-2 border-current" />)
                      : (isSelected ? <CheckSquare size={20} /> : <Square size={20} />)
                    }
                  </div>
                  <span className="font-medium text-sm leading-relaxed">{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-100 bg-white flex gap-4">
          {currentStep > 0 && (
            <button 
              onClick={handlePrev}
              className="w-14 h-14 flex items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:bg-gray-50"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          <button 
            onClick={handleNext}
            className="flex-1 h-14 bg-rose-700 text-white rounded-full font-bold shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 hover:bg-rose-800"
          >
            {currentStep === SURVEY_QUESTIONS.length - 1 ? '完成檢測' : '下一題'}
            {currentStep !== SURVEY_QUESTIONS.length - 1 && <ChevronRight size={20} />}
          </button>
        </div>
      </div>
    );
  };

  // --- Main Layout ---
  return (
    <div className="font-sans bg-white min-h-screen relative overflow-hidden select-none">
      
      <div className="fixed top-0 left-0 right-0 h-14 bg-white/90 backdrop-blur-md z-40 flex items-center justify-between px-4 border-b border-gray-100 shadow-sm">
        <span 
          onClick={() => setCurrentView('home')}
          className="font-serif font-bold text-rose-800 tracking-widest text-lg cursor-pointer active:opacity-70 transition-opacity"
        >
          SHISEIDO
        </span>
        {!isLoggedIn ? (
          <button 
            onClick={() => setShowLoginModal(true)}
            className="text-xs border border-gray-300 rounded-full px-4 py-1.5 hover:bg-gray-50 transition-colors"
          >
            登入
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1 text-xs font-medium text-gray-600">
                <Coins size={12} className="text-yellow-500" />
                <span>{userPoints} P</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center text-xs font-bold">王</div>
          </div>
        )}
      </div>

      <div className="pt-14 h-full">
        {currentView === 'home' && <HomeView />}
        {currentView === 'search' && <SearchView />}
        {currentView === 'cart' && <CartView />}
        {currentView === 'settings' && <SettingsView />}
        {currentView === 'product-detail' && <ProductDetailView />}
        {currentView === 'survey' && <SurveyView />}
      </div>

      {/* Dock (Hidden when survey is active) */}
      {currentView !== 'survey' && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 w-[90%] max-w-md z-[60]">
            <div className="bg-white/90 backdrop-blur-xl border border-white/40 shadow-2xl rounded-2xl flex justify-around items-center p-3">
              <NavIcon icon={Home} label="首頁" isActive={currentView === 'home'} onClick={() => setCurrentView('home')} />
              <NavIcon icon={Search} label="搜尋" isActive={currentView === 'search'} onClick={() => setCurrentView('search')} />
              <div className="relative">
                <NavIcon icon={ShoppingCart} label="購物車" isActive={currentView === 'cart'} onClick={() => setCurrentView('cart')} />
                {cart.length > 0 && <span className="absolute top-0 right-1 w-2.5 h-2.5 bg-rose-600 rounded-full"></span>}
              </div>
              <NavIcon icon={Settings} label="設定" isActive={currentView === 'settings'} onClick={() => setCurrentView('settings')} />
            </div>
        </div>
      )}

      {showLoginModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[70] flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl scale-100">
            <div className="text-center mb-6">
               <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Welcome Back</h3>
               <p className="text-gray-500 text-sm">登入以體驗專屬肌膚服務</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <input type="email" placeholder="Email" className="w-full bg-gray-50 p-3 rounded-lg border border-gray-200 outline-none focus:border-rose-300" required defaultValue="user@shiseido.com" />
              <input type="password" placeholder="Password" className="w-full bg-gray-50 p-3 rounded-lg border border-gray-200 outline-none focus:border-rose-300" required defaultValue="password" />
              <button type="submit" className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-black transition-colors">
                登入
              </button>
            </form>
            <button onClick={() => setShowLoginModal(false)} className="w-full mt-4 text-gray-400 text-sm hover:text-gray-600">取消</button>
          </div>
        </div>
      )}

      {showSurveyPrompt && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[70] flex items-center justify-center p-6 animate-fade-in">
          <div className="bg-white rounded-2xl p-6 w-full max-w-xs shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-rose-600"></div>
            <h3 className="text-lg font-bold text-gray-800 mb-2 mt-2">✨ 專屬肌膚檢測</h3>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              只要 1 分鐘，讓我們了解您的肌膚狀況，為您推薦最適合的環保小包裝產品。
            </p>
            <div className="flex flex-col gap-3">
              <button onClick={handleStartSurvey} className="w-full bg-rose-700 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-rose-800 transition-colors">
                立即填寫 (開啟問卷)
              </button>
              <button onClick={() => setShowSurveyPrompt(false)} className="w-full bg-white border border-gray-200 text-gray-500 py-2.5 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                下次再說
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

const NavIcon = ({ icon: Icon, label, isActive, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center w-12 h-12 transition-all ${isActive ? 'text-rose-600 scale-110' : 'text-gray-400 hover:text-gray-600'}`}>
    <Icon strokeWidth={isActive ? 2.5 : 2} size={22} />
  </button>
);

export default App;