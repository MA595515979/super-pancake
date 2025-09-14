// 1. 初始化变量：存储购物车数据、Bootstrap弹窗实例
let cart = []; // 购物车数组，存储选中的商品
const cartModal = new bootstrap.Modal(document.getElementById('cartModal')); // 购物车弹窗
const payModal = new bootstrap.Modal(document.getElementById('payModal')); // 付款弹窗

// 2. 页面加载完成后执行（确保DOM元素已存在）
document.addEventListener('DOMContentLoaded', function() {
    // 绑定「加入购物车」按钮点击事件
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', addToCart);
    });

    // 绑定「购物车按钮」点击事件（显示购物车弹窗）
    document.getElementById('cartBtn').addEventListener('click', showCart);

    // 绑定「付款成功」按钮点击事件（模拟付款完成）
    document.getElementById('successBtn').addEventListener('click', paySuccess);
});

// 3. 加入购物车函数
function addToCart(e) {
    // 获取按钮上的商品数据（通过data-*属性）
    const product = {
        id: e.target.dataset.id,
        name: e.target.dataset.name,
        price: Number(e.target.dataset.price), // 转成数字类型
        img: e.target.dataset.img,
        quantity: 1 // 默认购买数量1
    };

    // 检查商品是否已在购物车中（避免重复添加，只增加数量）
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(product); // 新增商品到购物车
    }

    // 更新购物车数量提示
    updateCartCount();

    // 提示用户添加成功
    alert(`${product.name} 已加入购物车！`);
}

// 4. 更新购物车数量（导航栏上的数字）
function updateCartCount() {
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalQuantity;
}

// 5. 显示购物车弹窗（加载购物车商品列表和总价）
function showCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCartContainer = document.getElementById('emptyCart');
    const cartList = document.querySelector('.list-group');
    const totalPriceElement = document.getElementById('totalPrice');
    const payBtn = document.getElementById('payBtn');

    // 清空购物车列表（避免重复添加）
    cartList.innerHTML = '';

    // 判断购物车是否为空
    if (cart.length === 0) {
        cartItemsContainer.classList.add('d-none'); // 隐藏商品列表
        emptyCartContainer.classList.remove('d-none'); // 显示空购物车提示
        payBtn.classList.add('d-none'); // 隐藏付款按钮
    } else {
        cartItemsContainer.classList.remove('d-none'); // 显示商品列表
        emptyCartContainer.classList.add('d-none'); // 隐藏空购物车提示
        payBtn.classList.remove('d-none'); // 显示付款按钮

        // 遍历购物车，添加商品到列表
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'list-group-item';
            itemElement.innerHTML = `
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <h6>${item.name}</h6>
                    <div class="d-flex align-items-center gap-3">
                        <span>数量：</span>
                        <button class="btn btn-sm btn-outline-secondary decrease-quantity" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="btn btn-sm btn-outline-secondary increase-quantity" data-id="${item.id}">+</button>
                    </div>
                </div>
                <span class="cart-item-price">¥${(item.price * item.quantity).toFixed(2)}</span>
                <span class="remove-item" data-id="${item.id}">🗑️</span>
            `;
            cartList.appendChild(itemElement);
        });

        // 计算并显示总价
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        totalPriceElement.textContent = `¥${totalPrice.toFixed(2)}`;
        // 同步更新付款弹窗的总价
        document.getElementById('payTotal').textContent = `¥${totalPrice.toFixed(2)}`;

        // 绑定「增减数量」「删除商品」按钮事件（动态生成的元素需重新绑定）
        bindCartItemEvents();
    }

    // 显示购物车弹窗
    cartModal.show();
}

// 6. 绑定购物车商品的「增减数量」「删除」事件
function bindCartItemEvents() {
    // 减少数量
    document.querySelectorAll('.decrease-quantity').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.dataset.id;
            const item = cart.find(item => item.id === productId);
            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                // 数量为1时，减少则删除商品
                cart = cart.filter(item => item.id !== productId);
            }
            showCart(); // 重新加载购物车
            updateCartCount(); // 更新数量提示
        });
    });

    // 增加数量
    document.querySelectorAll('.increase-quantity').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.dataset.id;
            const item = cart.find(item => item.id === productId);
            item.quantity += 1;
            showCart();
            updateCartCount();
        });
    });

    // 删除商品
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.dataset.id;
            cart = cart.filter(item => item.id !== productId);
            showCart();
            updateCartCount();
        });
    });
}

// 7. 模拟付款成功
function paySuccess() {
    // 关闭付款弹窗
    payModal.hide();

    // 提示付款成功
    alert('付款成功！订单已提交，我们将尽快为您发货～');

    // 清空购物车（付款后重置）
    cart = [];
    updateCartCount();

    // 关闭购物车弹窗（若打开）
    cartModal.hide();
}