<?php
/**
 * The Template for displaying all single products
 *
 * @package MS_Gourmets
 * @since 1.0.0
 */

defined('ABSPATH') || exit;

get_header('shop'); ?>

<main class="single-product-main">
    <div class="container">
        
        <?php while (have_posts()) : ?>
            <?php the_post(); ?>

            <div class="product-navigation">
                <?php
                /**
                 * Hook: woocommerce_before_single_product.
                 *
                 * @hooked woocommerce_output_all_notices - 10
                 */
                do_action('woocommerce_before_single_product');
                ?>
                
                <!-- Breadcrumb -->
                <nav class="woocommerce-breadcrumb" aria-label="breadcrumb">
                    <?php woocommerce_breadcrumb(); ?>
                </nav>
            </div>

            <div id="product-<?php the_ID(); ?>" <?php wc_product_class('single-product-layout', $product); ?>>

                <div class="product-gallery-section">
                    <?php
                    /**
                     * Hook: woocommerce_before_single_product_summary.
                     *
                     * @hooked woocommerce_show_product_sale_flash - 10
                     * @hooked woocommerce_show_product_images - 20
                     */
                    do_action('woocommerce_before_single_product_summary');
                    ?>
                </div>

                <div class="product-summary-section">
                    <div class="summary entry-summary">
                        <?php
                        /**
                         * Hook: woocommerce_single_product_summary.
                         *
                         * @hooked woocommerce_template_single_title - 5
                         * @hooked woocommerce_template_single_rating - 10
                         * @hooked woocommerce_template_single_price - 10
                         * @hooked woocommerce_template_single_excerpt - 20
                         * @hooked woocommerce_template_single_add_to_cart - 30
                         * @hooked woocommerce_template_single_meta - 40
                         * @hooked woocommerce_template_single_sharing - 50
                         * @hooked WC_Structured_Data::generate_product_data() - 60
                         */
                        do_action('woocommerce_single_product_summary');
                        ?>
                    </div>
                </div>

            </div>

            <div class="product-details-section">
                <?php
                /**
                 * Hook: woocommerce_after_single_product_summary.
                 *
                 * @hooked woocommerce_output_product_data_tabs - 10
                 * @hooked woocommerce_upsell_display - 15
                 * @hooked woocommerce_output_related_products - 20
                 */
                do_action('woocommerce_after_single_product_summary');
                ?>
            </div>

            <?php
            /**
             * Hook: woocommerce_after_single_product.
             */
            do_action('woocommerce_after_single_product');
            ?>

        <?php endwhile; ?>

    </div>
</main>

<style>
/* Product Navigation */
.product-navigation {
    margin: 2rem 0;
}

.woocommerce-breadcrumb {
    font-size: 0.9rem;
    color: var(--muted-foreground);
}

.woocommerce-breadcrumb a {
    color: var(--primary);
    text-decoration: none;
}

.woocommerce-breadcrumb a:hover {
    text-decoration: underline;
}

/* Single Product Layout */
.single-product-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    margin-bottom: 4rem;
}

/* Product Gallery */
.product-gallery-section {
    position: sticky;
    top: 2rem;
    height: fit-content;
}

.woocommerce-product-gallery {
    position: relative;
}

.woocommerce-product-gallery__wrapper {
    position: relative;
}

.woocommerce-product-gallery__image {
    margin-bottom: 1rem;
}

.woocommerce-product-gallery__image img {
    width: 100%;
    height: auto;
    border-radius: var(--radius);
}

.woocommerce-product-gallery__trigger {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: var(--background);
    border: none;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 10;
    transition: all 0.3s ease;
}

.woocommerce-product-gallery__trigger:hover {
    background: var(--primary);
    color: var(--primary-foreground);
}

/* Product Gallery Thumbnails */
.flex-control-thumbs {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
    overflow-x: auto;
}

.flex-control-thumbs li {
    list-style: none;
    flex-shrink: 0;
}

.flex-control-thumbs img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: var(--radius);
    cursor: pointer;
    opacity: 0.6;
    transition: opacity 0.3s ease;
}

.flex-control-thumbs .flex-active img,
.flex-control-thumbs img:hover {
    opacity: 1;
}

/* Product Summary */
.product-summary-section {
    padding: 2rem 0;
}

.entry-summary .product_title {
    font-family: var(--font-serif);
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: var(--foreground);
}

.entry-summary .price {
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 1.5rem;
}

.entry-summary .price del {
    color: var(--muted-foreground);
    font-weight: 400;
    margin-right: 0.5rem;
}

.woocommerce-product-details__short-description {
    color: var(--muted-foreground);
    line-height: 1.6;
    margin-bottom: 2rem;
}

/* Add to Cart Form */
.cart {
    margin-bottom: 2rem;
    padding: 2rem;
    background: var(--card);
    border-radius: var(--radius);
    border: 1px solid var(--border);
}

.cart .quantity {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;
}

.cart .quantity label {
    font-weight: 500;
    color: var(--foreground);
}

.cart .quantity .qty {
    width: 60px;
    padding: 0.5rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    text-align: center;
    background: var(--background);
}

.cart .single_add_to_cart_button {
    width: 100%;
    padding: 1rem 2rem;
    background: var(--primary);
    color: var(--primary-foreground);
    border: none;
    border-radius: var(--radius);
    font-size: 1.125rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.cart .single_add_to_cart_button:hover {
    background: var(--accent);
    transform: translateY(-2px);
}

.cart .single_add_to_cart_button:disabled {
    background: var(--muted);
    color: var(--muted-foreground);
    cursor: not-allowed;
    transform: none;
}

/* Product Meta */
.product_meta {
    margin: 2rem 0;
    font-size: 0.9rem;
    color: var(--muted-foreground);
}

.product_meta > span {
    display: block;
    margin-bottom: 0.5rem;
}

.product_meta a {
    color: var(--primary);
    text-decoration: none;
}

.product_meta a:hover {
    text-decoration: underline;
}

/* Product Tabs */
.woocommerce-tabs {
    margin-top: 4rem;
}

.wc-tabs {
    display: flex;
    border-bottom: 2px solid var(--border);
    margin-bottom: 2rem;
    list-style: none;
    padding: 0;
}

.wc-tabs li {
    margin-right: 2rem;
}

.wc-tabs li a {
    display: block;
    padding: 1rem 0;
    color: var(--muted-foreground);
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s ease;
    border-bottom: 2px solid transparent;
}

.wc-tabs li.active a,
.wc-tabs li a:hover {
    color: var(--primary);
    border-bottom-color: var(--primary);
}

.wc-tab-content {
    line-height: 1.6;
}

/* Related Products & Upsells */
.related.products,
.upsells.products {
    margin-top: 4rem;
}

.related .products,
.upsells .products {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 2rem;
    list-style: none;
    padding: 0;
    margin: 2rem 0 0;
}

/* Star Rating */
.woocommerce-product-rating {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.star-rating {
    display: flex;
    font-size: 1rem;
}

.star-rating span {
    color: #fbbf24;
}

.woocommerce-review-link {
    color: var(--muted-foreground);
    text-decoration: none;
    font-size: 0.9rem;
}

.woocommerce-review-link:hover {
    color: var(--primary);
}

/* Sale Flash */
.onsale {
    position: absolute;
    top: 1rem;
    left: 1rem;
    background: var(--primary);
    color: var(--primary-foreground);
    padding: 0.5rem 1rem;
    border-radius: var(--radius);
    font-size: 0.875rem;
    font-weight: 600;
    z-index: 10;
}

/* Responsive Design */
@media (max-width: 768px) {
    .single-product-layout {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
    
    .product-gallery-section {
        position: static;
    }
    
    .entry-summary .product_title {
        font-size: 2rem;
    }
    
    .entry-summary .price {
        font-size: 1.5rem;
    }
    
    .cart {
        padding: 1.5rem;
    }
    
    .wc-tabs {
        flex-direction: column;
        border-bottom: none;
    }
    
    .wc-tabs li {
        margin-right: 0;
        margin-bottom: 0.5rem;
    }
    
    .wc-tabs li a {
        padding: 0.75rem 1rem;
        background: var(--card);
        border-radius: var(--radius);
        border-bottom: none;
    }
    
    .wc-tabs li.active a {
        background: var(--primary);
        color: var(--primary-foreground);
    }
}
</style>

<?php get_footer('shop'); ?>