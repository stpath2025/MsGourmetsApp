<?php
/**
 * The template for displaying product content within loops
 *
 * @package MS_Gourmets
 * @since 1.0.0
 */

defined('ABSPATH') || exit;

global $product;

// Ensure visibility.
if (empty($product) || !$product->is_visible()) {
    return;
}
?>
<li <?php wc_product_class('product-card', $product); ?>>
    
    <div class="product-image">
        <a href="<?php the_permalink(); ?>">
            <?php
            /**
             * Hook: woocommerce_before_shop_loop_item_title.
             *
             * @hooked woocommerce_show_product_loop_sale_flash - 10
             * @hooked woocommerce_template_loop_product_thumbnail - 10
             */
            do_action('woocommerce_before_shop_loop_item_title');
            ?>
        </a>
        
        <?php if ($product->is_on_sale()) : ?>
            <div class="product-badge sale-badge">
                <?php esc_html_e('Promo', 'ms-gourmets'); ?>
            </div>
        <?php endif; ?>
        
        <?php if (!$product->is_in_stock()) : ?>
            <div class="product-badge stock-badge">
                <?php esc_html_e('Rupture', 'ms-gourmets'); ?>
            </div>
        <?php endif; ?>
    </div>

    <div class="product-content">
        <div class="product-categories">
            <?php echo wc_get_product_category_list($product->get_id(), ', ', '<span class="posted_in">', '</span>'); ?>
        </div>
        
        <h3 class="product-title">
            <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
        </h3>

        <?php if ($product->get_short_description()) : ?>
            <div class="product-excerpt">
                <?php echo wp_kses_post(wp_trim_words($product->get_short_description(), 15)); ?>
            </div>
        <?php endif; ?>

        <div class="product-meta">
            <div class="product-price">
                <?php
                /**
                 * Hook: woocommerce_after_shop_loop_item_title.
                 *
                 * @hooked woocommerce_template_loop_rating - 5
                 * @hooked woocommerce_template_loop_price - 10
                 */
                do_action('woocommerce_after_shop_loop_item_title');
                ?>
            </div>
            
            <?php
            // Display allergens if available
            $allergens = $product->get_attribute('allergens');
            if ($allergens) : ?>
                <div class="product-allergens">
                    <i class="fas fa-exclamation-triangle"></i>
                    <span><?php echo esc_html($allergens); ?></span>
                </div>
            <?php endif; ?>
        </div>

        <div class="product-actions">
            <?php
            /**
             * Hook: woocommerce_after_shop_loop_item.
             *
             * @hooked woocommerce_template_loop_add_to_cart - 10
             */
            do_action('woocommerce_after_shop_loop_item');
            ?>
            
            <button class="btn-quick-view" data-product-id="<?php echo esc_attr($product->get_id()); ?>">
                <i class="fas fa-eye"></i>
                <span class="screen-reader-text"><?php esc_html_e('Aperçu rapide', 'ms-gourmets'); ?></span>
            </button>
        </div>
    </div>

</li>

<style>
/* Product Card */
.product-card {
    background: var(--card);
    border-radius: var(--radius);
    overflow: hidden;
    transition: all 0.3s ease;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    position: relative;
}

.product-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

/* Product Image */
.product-image {
    position: relative;
    overflow: hidden;
}

.product-image img {
    width: 100%;
    height: 250px;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
    transform: scale(1.05);
}

/* Product Badges */
.product-badge {
    position: absolute;
    top: 1rem;
    left: 1rem;
    padding: 0.25rem 0.75rem;
    border-radius: var(--radius);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    z-index: 10;
}

.sale-badge {
    background: var(--primary);
    color: var(--primary-foreground);
}

.stock-badge {
    background: var(--destructive);
    color: var(--destructive-foreground);
}

/* Product Content */
.product-content {
    padding: 1.5rem;
}

.product-categories {
    font-size: 0.75rem;
    color: var(--muted-foreground);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.5rem;
}

.product-categories a {
    color: var(--primary);
    text-decoration: none;
}

.product-title {
    font-family: var(--font-serif);
    font-size: 1.125rem;
    margin-bottom: 0.5rem;
    line-height: 1.3;
}

.product-title a {
    color: var(--foreground);
    text-decoration: none;
    transition: color 0.3s ease;
}

.product-title a:hover {
    color: var(--primary);
}

.product-excerpt {
    color: var(--muted-foreground);
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 1rem;
}

/* Product Meta */
.product-meta {
    margin-bottom: 1.5rem;
}

.product-price {
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 0.5rem;
}

.product-price del {
    color: var(--muted-foreground);
    font-weight: 400;
    margin-right: 0.5rem;
}

.product-allergens {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.75rem;
    color: var(--muted-foreground);
}

.product-allergens i {
    color: var(--destructive);
}

/* Product Actions */
.product-actions {
    display: flex;
    gap: 0.5rem;
    align-items: center;
}

.product-actions .button {
    flex: 1;
    text-align: center;
    padding: 0.75rem 1rem;
    background: var(--primary);
    color: var(--primary-foreground);
    border: none;
    border-radius: var(--radius);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: all 0.3s ease;
    cursor: pointer;
}

.product-actions .button:hover {
    background: var(--accent);
    transform: translateY(-2px);
}

.product-actions .button.loading::after {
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

.btn-quick-view {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background: var(--secondary);
    color: var(--secondary-foreground);
    border: none;
    border-radius: var(--radius);
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-quick-view:hover {
    background: var(--primary);
    color: var(--primary-foreground);
}

/* Star Rating */
.star-rating {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    font-size: 0.75rem;
    margin-bottom: 0.5rem;
}

.star-rating .star {
    color: var(--muted-foreground);
}

.star-rating .star.filled {
    color: #fbbf24;
}

/* Animations */
@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

/* Responsive */
@media (max-width: 768px) {
    .product-content {
        padding: 1rem;
    }
    
    .product-title {
        font-size: 1rem;
    }
}
</style>