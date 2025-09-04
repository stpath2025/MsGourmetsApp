<?php
/**
 * The Template for displaying product archives (shop page)
 *
 * @package MS_Gourmets
 * @since 1.0.0
 */

defined('ABSPATH') || exit;

get_header('shop'); ?>

<div class="shop-header">
    <div class="container">
        <header class="woocommerce-products-header">
            <?php if (apply_filters('woocommerce_show_page_title', true)) : ?>
                <h1 class="woocommerce-products-header__title page-title"><?php woocommerce_page_title(); ?></h1>
            <?php endif; ?>

            <?php
            /**
             * Hook: woocommerce_archive_description.
             *
             * @hooked woocommerce_taxonomy_archive_description - 10
             * @hooked woocommerce_product_archive_description - 10
             */
            do_action('woocommerce_archive_description');
            ?>
        </header>
    </div>
</div>

<main class="shop-main">
    <div class="container">
        
        <?php if (woocommerce_product_loop()) : ?>

            <div class="shop-controls">
                <?php
                /**
                 * Hook: woocommerce_before_shop_loop.
                 *
                 * @hooked woocommerce_output_all_notices - 10
                 * @hooked woocommerce_result_count - 20
                 * @hooked woocommerce_catalog_ordering - 30
                 */
                do_action('woocommerce_before_shop_loop');
                ?>
            </div>

            <div class="products-grid">
                <?php woocommerce_product_loop_start(); ?>

                <?php if (wc_get_loop_prop('is_shortcode')) : ?>
                    <?php
                    $columns = wc_get_loop_prop('columns');
                    ?>
                <?php endif; ?>

                <?php while (have_posts()) : ?>
                    <?php
                    the_post();

                    /**
                     * Hook: woocommerce_shop_loop.
                     */
                    do_action('woocommerce_shop_loop');

                    wc_get_template_part('content', 'product');
                    ?>
                <?php endwhile; ?>

                <?php woocommerce_product_loop_end(); ?>
            </div>

            <?php
            /**
             * Hook: woocommerce_after_shop_loop.
             *
             * @hooked woocommerce_pagination - 10
             */
            do_action('woocommerce_after_shop_loop');
            ?>

        <?php else : ?>

            <div class="no-products">
                <?php
                /**
                 * Hook: woocommerce_no_products_found.
                 *
                 * @hooked wc_no_products_found - 10
                 */
                do_action('woocommerce_no_products_found');
                ?>
            </div>

        <?php endif; ?>

    </div>
</main>

<style>
/* Shop Header */
.shop-header {
    background: linear-gradient(135deg, var(--card) 0%, var(--background) 100%);
    padding: 3rem 0;
    text-align: center;
    margin-bottom: 3rem;
}

.woocommerce-products-header__title {
    font-family: var(--font-serif);
    font-size: 3rem;
    margin-bottom: 1rem;
    color: var(--foreground);
}

.woocommerce-products-header .term-description {
    font-size: 1.125rem;
    color: var(--muted-foreground);
    max-width: 600px;
    margin: 0 auto;
}

/* Shop Controls */
.shop-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    padding: 1rem;
    background: var(--card);
    border-radius: var(--radius);
}

.woocommerce-result-count {
    color: var(--muted-foreground);
    font-size: 0.9rem;
}

.woocommerce-ordering {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.woocommerce-ordering select {
    padding: 0.5rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--background);
    color: var(--foreground);
}

.woocommerce-ordering select:focus {
    outline: none;
    border-color: var(--primary);
}

/* Products Grid */
.products-grid {
    margin-bottom: 3rem;
}

.products {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
    list-style: none;
    padding: 0;
    margin: 0;
}

/* No Products */
.no-products {
    text-align: center;
    padding: 4rem 2rem;
    background: var(--card);
    border-radius: var(--radius);
}

.no-products p {
    font-size: 1.125rem;
    color: var(--muted-foreground);
    margin-bottom: 2rem;
}

/* Pagination */
.woocommerce-pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 3rem;
}

.woocommerce-pagination .page-numbers {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 40px;
    height: 40px;
    margin: 0 0.25rem;
    padding: 0.5rem;
    background: var(--background);
    color: var(--foreground);
    text-decoration: none;
    border-radius: var(--radius);
    border: 1px solid var(--border);
    transition: all 0.3s ease;
}

.woocommerce-pagination .page-numbers:hover,
.woocommerce-pagination .page-numbers.current {
    background: var(--primary);
    color: var(--primary-foreground);
    border-color: var(--primary);
}

.woocommerce-pagination .page-numbers.dots {
    background: transparent;
    border: none;
}

/* Responsive */
@media (max-width: 768px) {
    .shop-controls {
        flex-direction: column;
        gap: 1rem;
        text-align: center;
    }
    
    .products {
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1rem;
    }
    
    .woocommerce-products-header__title {
        font-size: 2rem;
    }
}
</style>

<?php get_footer('shop'); ?>