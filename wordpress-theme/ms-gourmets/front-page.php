<?php
/**
 * Template for displaying the front page
 *
 * @package MS_Gourmets
 * @since 1.0.0
 */

get_header(); ?>

<main id="primary" class="site-main">
    
    <!-- Hero Section -->
    <section class="hero-section">
        <div class="container">
            <div class="hero-content">
                <h1 class="hero-title">
                    <?php echo esc_html(get_theme_mod('hero_title', __('Cookies Artisanaux de Valenciennes', 'ms-gourmets'))); ?>
                </h1>
                <p class="hero-subtitle">
                    <?php echo esc_html(get_theme_mod('hero_subtitle', __('Découvrez nos délicieux cookies artisanaux, préparés avec amour dans notre atelier de Valenciennes.', 'ms-gourmets'))); ?>
                </p>
                <div class="hero-actions">
                    <?php if (function_exists('wc_get_page_permalink')) : ?>
                        <a href="<?php echo esc_url(wc_get_page_permalink('shop')); ?>" class="btn btn-primary">
                            <i class="fas fa-cookie-bite"></i>
                            <?php esc_html_e('Commander Maintenant', 'ms-gourmets'); ?>
                        </a>
                    <?php endif; ?>
                    <a href="#featured" class="btn btn-outline">
                        <?php esc_html_e('Découvrir', 'ms-gourmets'); ?>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Featured Product Section -->
    <section id="featured" class="featured-section">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title"><?php esc_html_e('Le Cookie du Moment', 'ms-gourmets'); ?></h2>
                <p class="section-subtitle"><?php esc_html_e('Notre création spéciale, mise à jour quotidiennement', 'ms-gourmets'); ?></p>
            </div>
            
            <?php 
            $featured_product = ms_gourmets_get_featured_product();
            if ($featured_product) : ?>
                <div class="featured-product">
                    <div class="featured-product-card">
                        <?php if (is_a($featured_product, 'WC_Product')) : ?>
                            <!-- WooCommerce Product -->
                            <div class="featured-image">
                                <?php echo woocommerce_get_product_thumbnail(); ?>
                            </div>
                            <div class="featured-content">
                                <h3 class="featured-title"><?php echo esc_html($featured_product->get_name()); ?></h3>
                                <p class="featured-description"><?php echo wp_kses_post($featured_product->get_short_description()); ?></p>
                                <div class="featured-meta">
                                    <span class="featured-price"><?php echo $featured_product->get_price_html(); ?></span>
                                    <?php
                                    $attributes = $featured_product->get_attributes();
                                    if (!empty($attributes['allergens'])) :
                                        $allergens = $featured_product->get_attribute('allergens');
                                        if ($allergens) : ?>
                                            <div class="featured-allergens">
                                                <i class="fas fa-exclamation-triangle"></i>
                                                <span><?php echo esc_html($allergens); ?></span>
                                            </div>
                                        <?php endif;
                                    endif; ?>
                                </div>
                                <div class="featured-actions">
                                    <?php woocommerce_template_loop_add_to_cart(); ?>
                                </div>
                            </div>
                        <?php else : ?>
                            <!-- Custom Featured Product Post -->
                            <div class="featured-image">
                                <?php if (has_post_thumbnail($featured_product->ID)) : ?>
                                    <?php echo get_the_post_thumbnail($featured_product->ID, 'large'); ?>
                                <?php endif; ?>
                            </div>
                            <div class="featured-content">
                                <h3 class="featured-title"><?php echo esc_html($featured_product->post_title); ?></h3>
                                <p class="featured-description"><?php echo wp_kses_post($featured_product->post_content); ?></p>
                                <div class="featured-actions">
                                    <a href="<?php echo esc_url(wc_get_page_permalink('shop')); ?>" class="btn btn-primary">
                                        <?php esc_html_e('Voir tous les produits', 'ms-gourmets'); ?>
                                    </a>
                                </div>
                            </div>
                        <?php endif; ?>
                    </div>
                </div>
            <?php else : ?>
                <div class="no-featured-product">
                    <p><?php esc_html_e('Aucun cookie du moment disponible', 'ms-gourmets'); ?></p>
                    <?php if (function_exists('wc_get_page_permalink')) : ?>
                        <a href="<?php echo esc_url(wc_get_page_permalink('shop')); ?>" class="btn btn-primary">
                            <?php esc_html_e('Voir tous nos produits', 'ms-gourmets'); ?>
                        </a>
                    <?php endif; ?>
                </div>
            <?php endif; ?>
        </div>
    </section>

    <!-- Categories Section -->
    <section class="categories-section">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title"><?php esc_html_e('Notre Boutique', 'ms-gourmets'); ?></h2>
                <p class="section-subtitle"><?php esc_html_e('Découvrez nos délicieuses créations artisanales', 'ms-gourmets'); ?></p>
            </div>
            
            <?php 
            $categories = ms_gourmets_get_product_categories();
            if (!empty($categories)) : ?>
                <div class="category-grid">
                    <?php foreach ($categories as $category) : ?>
                        <div class="category-card">
                            <a href="<?php echo esc_url(get_term_link($category)); ?>">
                                <div class="category-content">
                                    <div class="category-icon">
                                        <?php 
                                        // Map category slugs to emojis
                                        $icons = array(
                                            'cookie-moment' => '🍪',
                                            'cookies-fourres' => '🥜',
                                            'cookies-gourmets' => '✨',
                                            'cookies-pizzas' => '🍕',
                                        );
                                        echo isset($icons[$category->slug]) ? $icons[$category->slug] : '🍪';
                                        ?>
                                    </div>
                                    <h3 class="category-title"><?php echo esc_html($category->name); ?></h3>
                                    <p class="category-description"><?php echo esc_html($category->description); ?></p>
                                    <span class="btn btn-outline category-btn"><?php esc_html_e('Découvrir', 'ms-gourmets'); ?></span>
                                </div>
                            </a>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
            
            <div class="section-cta">
                <?php if (function_exists('wc_get_page_permalink')) : ?>
                    <a href="<?php echo esc_url(wc_get_page_permalink('shop')); ?>" class="btn btn-primary btn-lg">
                        <i class="fas fa-cookie-bite"></i>
                        <?php esc_html_e('Commander Maintenant', 'ms-gourmets'); ?>
                    </a>
                <?php endif; ?>
            </div>
        </div>
    </section>

    <!-- Newsletter Section -->
    <section class="newsletter-section cookie-texture">
        <div class="container">
            <div class="newsletter-content">
                <h2 class="newsletter-title"><?php esc_html_e('Restez Informé', 'ms-gourmets'); ?></h2>
                <p class="newsletter-subtitle"><?php esc_html_e('Recevez nos dernières créations et offres spéciales', 'ms-gourmets'); ?></p>
                
                <!-- Newsletter Form -->
                <form class="newsletter-form" action="#" method="post">
                    <div class="form-group">
                        <input type="email" name="email" placeholder="<?php esc_attr_e('Votre adresse email', 'ms-gourmets'); ?>" required>
                        <button type="submit" class="btn btn-primary">
                            <?php esc_html_e("S'abonner", 'ms-gourmets'); ?>
                        </button>
                    </div>
                    <p class="newsletter-note">
                        <?php esc_html_e('En vous abonnant, vous acceptez de recevoir nos communications. Vous pouvez vous désabonner à tout moment.', 'ms-gourmets'); ?>
                    </p>
                </form>
            </div>
        </div>
    </section>

</main>

<style>
/* Hero Section Styles */
.hero-section {
    padding: 6rem 0;
    text-align: center;
    background: linear-gradient(135deg, var(--card) 0%, var(--background) 100%);
    position: relative;
    overflow: hidden;
}

.hero-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
        radial-gradient(circle at 25% 25%, rgba(242, 140, 40, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 75% 75%, rgba(242, 140, 40, 0.05) 0%, transparent 50%);
    z-index: 1;
}

.hero-content {
    position: relative;
    z-index: 2;
    max-width: 800px;
    margin: 0 auto;
}

.hero-title {
    font-size: 4rem;
    margin-bottom: 1.5rem;
    font-family: var(--font-serif);
    color: var(--foreground);
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.hero-subtitle {
    font-size: 1.25rem;
    color: var(--muted-foreground);
    margin-bottom: 3rem;
    line-height: 1.6;
}

.hero-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
}

/* Featured Section */
.featured-section {
    padding: 5rem 0;
    background-color: var(--card);
}

.section-header {
    text-align: center;
    margin-bottom: 4rem;
}

.section-title {
    font-size: 3rem;
    margin-bottom: 1rem;
    font-family: var(--font-serif);
}

.section-subtitle {
    font-size: 1.125rem;
    color: var(--muted-foreground);
}

.featured-product {
    max-width: 1000px;
    margin: 0 auto;
}

.featured-product-card {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    background: var(--background);
    border-radius: 1rem;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.featured-image {
    position: relative;
    overflow: hidden;
}

.featured-image img {
    width: 100%;
    height: 400px;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.featured-product-card:hover .featured-image img {
    transform: scale(1.05);
}

.featured-content {
    padding: 3rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.featured-title {
    font-size: 2rem;
    margin-bottom: 1rem;
    font-family: var(--font-serif);
}

.featured-description {
    color: var(--muted-foreground);
    margin-bottom: 2rem;
    line-height: 1.6;
}

.featured-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 2rem;
}

.featured-price {
    font-size: 2rem;
    font-weight: 700;
    color: var(--primary);
}

.featured-allergens {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--muted-foreground);
    font-size: 0.9rem;
}

/* Categories Section */
.categories-section {
    padding: 5rem 0;
    background-color: var(--background);
}

.category-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    margin-bottom: 3rem;
}

.category-card {
    background: var(--card);
    border-radius: 1rem;
    overflow: hidden;
    transition: all 0.3s ease;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.category-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.category-card a {
    text-decoration: none;
    color: inherit;
    display: block;
}

.category-content {
    padding: 2rem;
    text-align: center;
}

.category-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.category-title {
    font-size: 1.25rem;
    margin-bottom: 1rem;
    font-family: var(--font-serif);
}

.category-description {
    color: var(--muted-foreground);
    margin-bottom: 1.5rem;
    line-height: 1.5;
}

.category-btn {
    display: inline-block;
    width: 100%;
}

.section-cta {
    text-align: center;
}

.btn-lg {
    padding: 1rem 2rem;
    font-size: 1.125rem;
}

/* Newsletter Section */
.newsletter-section {
    padding: 4rem 0;
    background-color: var(--muted);
    text-align: center;
}

.newsletter-title {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    font-family: var(--font-serif);
}

.newsletter-subtitle {
    font-size: 1.125rem;
    color: var(--muted-foreground);
    margin-bottom: 2rem;
}

.newsletter-form {
    max-width: 500px;
    margin: 0 auto;
}

.form-group {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
}

.form-group input {
    flex: 1;
    padding: 1rem;
    border: 2px solid var(--border);
    border-radius: var(--radius);
    font-size: 1rem;
    background: var(--background);
}

.form-group input:focus {
    outline: none;
    border-color: var(--primary);
}

.newsletter-note {
    font-size: 0.875rem;
    color: var(--muted-foreground);
    line-height: 1.4;
}

/* No Featured Product */
.no-featured-product {
    text-align: center;
    padding: 4rem 2rem;
    color: var(--muted-foreground);
}

/* Responsive Design */
@media (max-width: 768px) {
    .hero-title {
        font-size: 2.5rem;
    }
    
    .hero-actions {
        gap: 0.5rem;
    }
    
    .featured-product-card {
        grid-template-columns: 1fr;
    }
    
    .featured-content {
        padding: 2rem;
    }
    
    .category-grid {
        grid-template-columns: 1fr;
    }
    
    .form-group {
        flex-direction: column;
    }
    
    .section-title {
        font-size: 2rem;
    }
}
</style>

<?php get_footer(); ?>