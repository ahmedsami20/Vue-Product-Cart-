const { createApp } = Vue;

createApp({
    data() {
        return {
            cartCount: 0,
            showProducts: true,
            discount: 15,
            cartItems: [],
            
            products: [
                {
                    id: 1,
                    name: "Wireless Headphones",
                    price: 3919.99, 
                    inStock: true,
                    description: "Premium quality wireless headphones with noise cancellation.",
                    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop"
                },
                {
                    id: 2,
                    name: "Smart Watch",
                    price: 9799.99, 
                    inStock: true,
                    description: "Feature-rich smartwatch with health monitoring and GPS.",
                    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop"
                },
                {
                    id: 3,
                    name: "Bluetooth Speaker",
                    price: 2259.99, 
                    inStock: true,
                    description: "Portable wireless speaker with excellent sound quality.",
                    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=200&fit=crop"
                },
                {
                    id: 4,
                    name: "Gaming Mouse",
                    price: 1469.99, 
                    inStock: false,
                    description: "High-precision gaming mouse with customizable buttons.",
                    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop"
                },
                {
                    id: 5,
                    name: "USB-C Cable",
                    price: 536.99, 
                    inStock: true,
                    description: "Durable USB-C cable for fast charging and data transfer.",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2DwKTwmdSeKzkBBWvbZTdNXkd3D9M-lXu1Q&s"
                },
                {
                    id: 6,
                    name: "Laptop Stand",
                    price: 859.99, 
                    inStock: false,
                    description: "Adjustable aluminum laptop stand for better ergonomics.",
                    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3gyAVEqo11q935dNKioz8nEhk0H-YlP_EPw&s"
                }
            ]
        }
    },
    computed: {
        totalPrice() {
            return this.cartItems.reduce((total, item) => {
                const discountedPrice = item.price * (1 - this.discount / 100);
                return total + (discountedPrice * item.quantity);
            }, 0);
        },
        savedAmount() {
            const originalTotal = this.cartItems.reduce((total, item) => {
                return total + (item.price * item.quantity);
            }, 0);
            return originalTotal - this.totalPrice;
        }
    },
    methods: {
        // format currency for Egyptian Pounds
        formatCurrency(amount) {
            return new Intl.NumberFormat('ar-EG', {
                style: 'currency',
                currency: 'EGP',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(amount);
        },
        
        // alternative simple format if intl is not supported
        formatEGP(amount) {
            return `EGP ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        },
        addToCart(product) {
            if (!product.inStock) return;
            
            // check if product already in cart
            const existingItem = this.cartItems.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                this.cartItems.push({
                    ...product,
                    quantity: 1
                });
            }
            
            this.cartCount++;
            
            // show success message
            this.showAlert(`${product.name} added to cart!`, 'success');
        },
        clearCart() {
            this.cartItems = [];
            this.cartCount = 0;
            this.showAlert('Cart cleared!', 'info');
        },
        showAlert(message, type = 'info') {
            // create a temporary alert element
            const alert = document.createElement('div');
            alert.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
            alert.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
            alert.innerHTML = `
                <i class="fas fa-check-circle me-2"></i>
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            `;
            
            document.body.appendChild(alert);
            
            // auto remove after 3 seconds
            setTimeout(() => {
                if (alert.parentNode) {
                    alert.remove();
                }
            }, 3000);
        }
    }
}).mount('#app');