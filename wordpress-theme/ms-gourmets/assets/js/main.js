/**
 * MS Gourmets Theme JavaScript
 * 
 * @package MS_Gourmets
 * @since 1.0.0
 */

(function($) {
    'use strict';

    // Initialize when DOM is ready
    $(document).ready(function() {
        MSGourmets.init();
    });

    // Main theme object
    window.MSGourmets = {
        
        init: function() {
            this.mobileMenu();
            this.stickyHeader();
            this.smoothScroll();
            this.addToCart();
            this.quickView();
            this.productGallery();
            this.newsletter();
            this.backToTop();
            this.cartUpdates();
        },

        // Mobile menu functionality
        mobileMenu: function() {
            $('.mobile-menu-toggle').on('click', function(e) {
                e.preventDefault();
                
                const $menu = $('.main-navigation');
                const $toggle = $(this);
                const isExpanded = $toggle.attr('aria-expanded') === 'true';
                
                $toggle.attr('aria-expanded', !isExpanded);
                $menu.toggleClass('is-open');
                $('body').toggleClass('menu-open');
                
                // Toggle icon
                const $icon = $toggle.find('i');
                if ($menu.hasClass('is-open')) {
                    $icon.removeClass('fa-bars').addClass('fa-times');
                } else {
                    $icon.removeClass('fa-times').addClass('fa-bars');
                }
            });

            // Close menu on outside click
            $(document).on('click', function(e) {
                if (!$(e.target).closest('.main-navigation, .mobile-menu-toggle').length) {
                    $('.main-navigation').removeClass('is-open');
                    $('.mobile-menu-toggle').attr('aria-expanded', 'false');
                    $('body').removeClass('menu-open');
                    $('.mobile-menu-toggle i').removeClass('fa-times').addClass('fa-bars');
                }
            });
        },

        // Sticky header on scroll
        stickyHeader: function() {
            let lastScrollTop = 0;
            const $header = $('.site-header');
            
            $(window).scroll(function() {
                const scrollTop = $(this).scrollTop();
                
                if (scrollTop > 100) {
                    $header.addClass('scrolled');
                } else {
                    $header.removeClass('scrolled');
                }
                
                // Hide header on scroll down, show on scroll up
                if (scrollTop > lastScrollTop && scrollTop > 200) {
                    $header.addClass('header-hidden');
                } else {
                    $header.removeClass('header-hidden');
                }
                
                lastScrollTop = scrollTop;
            });
        },

        // Smooth scroll for anchor links
        smoothScroll: function() {
            $('a[href^="#"]').on('click', function(e) {
                const target = $($(this).attr('href'));
                
                if (target.length) {
                    e.preventDefault();
                    $('html, body').animate({
                        scrollTop: target.offset().top - 100
                    }, 800);
                }
            });
        },

        // Enhanced Add to Cart functionality
        addToCart: function() {
            $('body').on('click', '.add_to_cart_button:not(.product_type_variable)', function(e) {
                e.preventDefault();
                
                const $button = $(this);
                const productId = $button.data('product_id');
                const quantity = $button.closest('.product').find('.qty').val() || 1;
                
                if ($button.hasClass('loading')) {
                    return;
                }
                
                $button.addClass('loading');
                
                $.ajax({
                    type: 'POST',
                    url: ms_gourmets_ajax.ajax_url,
                    data: {
                        action: 'add_to_cart',
                        product_id: productId,
                        quantity: quantity,
                        nonce: ms_gourmets_ajax.nonce
                    },
                    success: function(response) {
                        if (response.success) {
                            // Update cart count
                            $('.cart-count').text(response.data.cart_count);
                            
                            // Show success message
                            MSGourmets.showNotification(response.data.message, 'success');
                            
                            // Trigger cart update event
                            $('body').trigger('added_to_cart', [response.fragments, response.cart_hash, $button]);
                        } else {
                            MSGourmets.showNotification(response.data.message, 'error');
                        }
                    },
                    error: function() {
                        MSGourmets.showNotification('Erreur lors de l\'ajout au panier', 'error');
                    },
                    complete: function() {
                        $button.removeClass('loading');
                    }
                });
            });
        },

        // Quick view functionality
        quickView: function() {
            $('body').on('click', '.btn-quick-view', function(e) {
                e.preventDefault();
                
                const productId = $(this).data('product-id');
                const $modal = $('#quick-view-modal');
                
                if ($modal.length === 0) {
                    $('body').append('<div id="quick-view-modal" class="modal"><div class="modal-content"><span class="modal-close">&times;</span><div class="modal-body"></div></div></div>');
                }
                
                const $modalBody = $('#quick-view-modal .modal-body');
                
                $modalBody.html('<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i></div>');
                $('#quick-view-modal').addClass('active');
                
                $.ajax({
                    type: 'POST',
                    url: ms_gourmets_ajax.ajax_url,
                    data: {
                        action: 'quick_view_product',
                        product_id: productId,
                        nonce: ms_gourmets_ajax.nonce
                    },
                    success: function(response) {
                        if (response.success) {
                            $modalBody.html(response.data.content);
                        } else {
                            $modalBody.html('<p>Erreur lors du chargement du produit</p>');
                        }
                    },
                    error: function() {
                        $modalBody.html('<p>Erreur de connexion</p>');
                    }
                });
            });
            
            // Close modal
            $('body').on('click', '.modal-close, .modal', function(e) {
                if (e.target === this) {
                    $('.modal').removeClass('active');
                }
            });
        },

        // Product gallery enhancements
        productGallery: function() {
            // Zoom on hover for desktop
            if ($(window).width() > 768) {
                $('.woocommerce-product-gallery__image').hover(function() {
                    $(this).find('img').css('transform', 'scale(1.2)');
                }, function() {
                    $(this).find('img').css('transform', 'scale(1)');
                });
            }
            
            // Custom gallery navigation
            $('.flex-control-thumbs img').on('click', function() {
                const src = $(this).attr('src');
                const $mainImage = $('.woocommerce-product-gallery__image img').first();
                
                $mainImage.attr('src', src);
                $('.flex-control-thumbs img').removeClass('active');
                $(this).addClass('active');
            });
        },

        // Newsletter subscription
        newsletter: function() {
            $('.newsletter-form').on('submit', function(e) {
                e.preventDefault();
                
                const $form = $(this);
                const $button = $form.find('button');
                const email = $form.find('input[name="email"]').val();
                
                if (!email) {
                    MSGourmets.showNotification('Veuillez saisir votre adresse email', 'error');
                    return;
                }
                
                $button.addClass('loading');
                
                $.ajax({
                    type: 'POST',
                    url: ms_gourmets_ajax.ajax_url,
                    data: {
                        action: 'newsletter_subscription',
                        email: email,
                        nonce: ms_gourmets_ajax.nonce
                    },
                    success: function(response) {
                        if (response.success) {
                            MSGourmets.showNotification(response.data.message, 'success');
                            $form[0].reset();
                        } else {
                            MSGourmets.showNotification(response.data.message, 'error');
                        }
                    },
                    error: function() {
                        MSGourmets.showNotification('Erreur lors de l\'inscription', 'error');
                    },
                    complete: function() {
                        $button.removeClass('loading');
                    }
                });
            });
        },

        // Back to top button
        backToTop: function() {
            const $backToTop = $('<button class="back-to-top" aria-label="Retour en haut"><i class="fas fa-arrow-up"></i></button>');
            $('body').append($backToTop);
            
            $(window).scroll(function() {
                if ($(this).scrollTop() > 500) {
                    $backToTop.addClass('visible');
                } else {
                    $backToTop.removeClass('visible');
                }
            });
            
            $backToTop.on('click', function() {
                $('html, body').animate({ scrollTop: 0 }, 800);
            });
        },

        // Cart updates and fragments
        cartUpdates: function() {
            $('body').on('updated_cart_totals updated_shipping_method', function() {
                // Update cart count
                const cartCount = $('.woocommerce-cart-form .cart_item').length;
                $('.cart-count').text(cartCount);
            });
            
            // Handle cart item removal
            $('body').on('click', '.remove_from_cart_button', function(e) {
                const $item = $(this).closest('.cart_item, .mini_cart_item');
                $item.addClass('removing');
            });
        },

        // Show notification
        showNotification: function(message, type = 'info') {
            const $notification = $(`
                <div class="notification notification-${type}">
                    <div class="notification-content">
                        <span class="notification-message">${message}</span>
                        <button class="notification-close">&times;</button>
                    </div>
                </div>
            `);
            
            $('body').append($notification);
            
            setTimeout(() => {
                $notification.addClass('show');
            }, 100);
            
            // Auto remove after 5 seconds
            setTimeout(() => {
                $notification.removeClass('show');
                setTimeout(() => {
                    $notification.remove();
                }, 300);
            }, 5000);
            
            // Manual close
            $notification.find('.notification-close').on('click', function() {
                $notification.removeClass('show');
                setTimeout(() => {
                    $notification.remove();
                }, 300);
            });
        },

        // Utility functions
        debounce: function(func, wait, immediate) {
            let timeout;
            return function executedFunction() {
                const context = this;
                const args = arguments;
                const later = function() {
                    timeout = null;
                    if (!immediate) func.apply(context, args);
                };
                const callNow = immediate && !timeout;
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
                if (callNow) func.apply(context, args);
            };
        }
    };

    // WooCommerce specific enhancements
    $(document).ready(function() {
        // Quantity input controls
        $('body').on('click', '.quantity-plus, .quantity-minus', function() {
            const $input = $(this).siblings('.qty');
            const currentVal = parseInt($input.val()) || 0;
            const max = parseInt($input.attr('max')) || 999;
            const min = parseInt($input.attr('min')) || 1;
            
            if ($(this).hasClass('quantity-plus') && currentVal < max) {
                $input.val(currentVal + 1).trigger('change');
            } else if ($(this).hasClass('quantity-minus') && currentVal > min) {
                $input.val(currentVal - 1).trigger('change');
            }
        });
    });

})(jQuery);

// CSS for JavaScript functionality
const dynamicStyles = `
<style>
/* Mobile Menu Styles */
.main-navigation.is-open {
    display: block !important;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;
    background: var(--background);
    z-index: 999;
    padding: 2rem;
}

.main-navigation.is-open .main-nav {
    flex-direction: column;
    gap: 2rem;
    padding-top: 4rem;
}

body.menu-open {
    overflow: hidden;
}

/* Header Scroll Effects */
.site-header.scrolled {
    background: rgba(245, 240, 230, 0.98);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.site-header.header-hidden {
    transform: translateY(-100%);
}

.site-header {
    transition: all 0.3s ease;
}

/* Loading States */
.loading::after {
    content: '';
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid currentColor;
    border-radius: 50%;
    border-top-color: transparent;
    animation: spin 1s linear infinite;
    margin-left: 0.5rem;
}

/* Modal Styles */
.modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
}

.modal.active {
    opacity: 1;
    visibility: visible;
}

.modal-content {
    background: var(--background);
    border-radius: var(--radius);
    max-width: 90vw;
    max-height: 90vh;
    overflow-y: auto;
    position: relative;
}

.modal-close {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    z-index: 10;
}

/* Notification Styles */
.notification {
    position: fixed;
    top: 2rem;
    right: 2rem;
    max-width: 300px;
    background: var(--card);
    border-radius: var(--radius);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    z-index: 1001;
    transform: translateX(100%);
    transition: transform 0.3s ease;
}

.notification.show {
    transform: translateX(0);
}

.notification-content {
    padding: 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
}

.notification-success {
    border-left: 4px solid #10b981;
}

.notification-error {
    border-left: 4px solid #ef4444;
}

.notification-close {
    background: none;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
    color: var(--muted-foreground);
}

/* Back to Top */
.back-to-top {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--primary);
    color: var(--primary-foreground);
    border: none;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 100;
}

.back-to-top.visible {
    opacity: 1;
    visibility: visible;
}

.back-to-top:hover {
    background: var(--accent);
    transform: translateY(-2px);
}

/* Quantity Controls */
.quantity {
    position: relative;
    display: inline-block;
}

.quantity-controls {
    display: flex;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
}

.quantity-minus,
.quantity-plus {
    background: var(--secondary);
    border: none;
    width: 35px;
    height: 35px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.quantity-minus:hover,
.quantity-plus:hover {
    background: var(--primary);
    color: var(--primary-foreground);
}

/* Cart Item Removing Animation */
.cart_item.removing,
.mini_cart_item.removing {
    opacity: 0.5;
    transform: scale(0.9);
    transition: all 0.3s ease;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

@media (max-width: 768px) {
    .notification {
        top: 1rem;
        right: 1rem;
        left: 1rem;
        max-width: none;
    }
    
    .back-to-top {
        bottom: 1rem;
        right: 1rem;
        width: 45px;
        height: 45px;
    }
}
</style>
`;

// Inject dynamic styles
document.head.insertAdjacentHTML('beforeend', dynamicStyles);