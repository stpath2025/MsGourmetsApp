<?php
/**
 * The template for displaying 404 pages (not found)
 *
 * @package MS_Gourmets
 * @since 1.0.0
 */

get_header(); ?>

<main id="primary" class="site-main">
    <div class="container">
        
        <div class="error-404-content">
            <div class="error-404-visual">
                <div class="error-code">404</div>
                <div class="error-icon">
                    <i class="fas fa-cookie-bite"></i>
                </div>
            </div>
            
            <div class="error-404-text">
                <h1 class="error-title"><?php esc_html_e('Oups ! Page introuvable', 'ms-gourmets'); ?></h1>
                <p class="error-message">
                    <?php esc_html_e('La page que vous cherchez semble avoir été dévorée comme un de nos délicieux cookies ! Elle n\'existe pas ou a été déplacée.', 'ms-gourmets'); ?>
                </p>
                
                <div class="error-actions">
                    <a href="<?php echo esc_url(home_url('/')); ?>" class="btn btn-primary">
                        <i class="fas fa-home"></i>
                        <?php esc_html_e('Retour à l\'accueil', 'ms-gourmets'); ?>
                    </a>
                    
                    <?php if (function_exists('wc_get_page_permalink')) : ?>
                        <a href="<?php echo esc_url(wc_get_page_permalink('shop')); ?>" class="btn btn-outline">
                            <i class="fas fa-shopping-bag"></i>
                            <?php esc_html_e('Voir nos produits', 'ms-gourmets'); ?>
                        </a>
                    <?php endif; ?>
                </div>
            </div>
        </div>
        
        <div class="error-404-help">
            <div class="help-section search-section">
                <h2><?php esc_html_e('Rechercher quelque chose ?', 'ms-gourmets'); ?></h2>
                <p><?php esc_html_e('Utilisez notre moteur de recherche pour trouver ce que vous cherchez.', 'ms-gourmets'); ?></p>
                <div class="search-form-wrapper">
                    <?php get_search_form(); ?>
                </div>
            </div>
            
            <div class="help-section popular-pages">
                <h2><?php esc_html_e('Pages populaires', 'ms-gourmets'); ?></h2>
                <ul class="popular-links">
                    <li>
                        <a href="<?php echo esc_url(home_url('/')); ?>">
                            <i class="fas fa-home"></i>
                            <?php esc_html_e('Accueil', 'ms-gourmets'); ?>
                        </a>
                    </li>
                    <?php if (function_exists('wc_get_page_permalink')) : ?>
                        <li>
                            <a href="<?php echo esc_url(wc_get_page_permalink('shop')); ?>">
                                <i class="fas fa-store"></i>
                                <?php esc_html_e('Boutique', 'ms-gourmets'); ?>
                            </a>
                        </li>
                        <li>
                            <a href="<?php echo esc_url(wc_get_page_permalink('myaccount')); ?>">
                                <i class="fas fa-user"></i>
                                <?php esc_html_e('Mon compte', 'ms-gourmets'); ?>
                            </a>
                        </li>
                    <?php endif; ?>
                    <?php
                    $contact_page = get_page_by_path('contact');
                    if ($contact_page) : ?>
                        <li>
                            <a href="<?php echo esc_url(get_permalink($contact_page->ID)); ?>">
                                <i class="fas fa-envelope"></i>
                                <?php esc_html_e('Contact', 'ms-gourmets'); ?>
                            </a>
                        </li>
                    <?php endif; ?>
                </ul>
            </div>
            
            <div class="help-section featured-products">
                <h2><?php esc_html_e('Nos cookies les plus populaires', 'ms-gourmets'); ?></h2>
                <?php
                $featured_products = wc_get_products(array(
                    'limit' => 4,
                    'orderby' => 'popularity',
                    'status' => 'publish',
                ));
                
                if ($featured_products) : ?>
                    <div class="featured-products-grid">
                        <?php foreach ($featured_products as $product) : ?>
                            <div class="featured-product-card">
                                <a href="<?php echo esc_url($product->get_permalink()); ?>">
                                    <div class="product-image">
                                        <?php echo $product->get_image('medium'); ?>
                                    </div>
                                    <div class="product-info">
                                        <h3 class="product-name"><?php echo esc_html($product->get_name()); ?></h3>
                                        <div class="product-price"><?php echo $product->get_price_html(); ?></div>
                                    </div>
                                </a>
                            </div>
                        <?php endforeach; ?>
                    </div>
                <?php else : ?>
                    <p><?php esc_html_e('Aucun produit disponible pour le moment.', 'ms-gourmets'); ?></p>
                <?php endif; ?>
            </div>
        </div>
        
    </div>
</main>

<style>
/* Error 404 Main Content */
.error-404-content {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 3rem;
    align-items: center;
    margin: 4rem 0;
    padding: 3rem;
    background: var(--card);
    border-radius: var(--radius);
    text-align: center;
}

.error-404-visual {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
}

.error-code {
    font-family: var(--font-serif);
    font-size: 8rem;
    font-weight: 700;
    color: var(--primary);
    opacity: 0.2;
    position: absolute;
    z-index: 1;
}

.error-icon {
    position: relative;
    z-index: 2;
    font-size: 4rem;
    color: var(--primary);
    animation: bounce 2s infinite;
}

.error-title {
    font-family: var(--font-serif);
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: var(--foreground);
}

.error-message {
    font-size: 1.125rem;
    color: var(--muted-foreground);
    line-height: 1.6;
    margin-bottom: 2rem;
    max-width: 500px;
}

.error-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
}

/* Help Sections */
.error-404-help {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 3rem;
    margin: 4rem 0;
}

.help-section {
    background: var(--card);
    padding: 2rem;
    border-radius: var(--radius);
    text-align: center;
}

.help-section h2 {
    font-family: var(--font-serif);
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: var(--foreground);
}

.help-section p {
    color: var(--muted-foreground);
    margin-bottom: 1.5rem;
}

/* Search Section */
.search-form-wrapper {
    max-width: 300px;
    margin: 0 auto;
}

/* Popular Pages */
.popular-links {
    list-style: none;
    padding: 0;
    margin: 0;
}

.popular-links li {
    margin-bottom: 1rem;
}

.popular-links a {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem;
    background: var(--background);
    border-radius: var(--radius);
    text-decoration: none;
    color: var(--foreground);
    transition: all 0.3s ease;
}

.popular-links a:hover {
    background: var(--primary);
    color: var(--primary-foreground);
    transform: translateX(4px);
}

.popular-links i {
    width: 20px;
    text-align: center;
}

/* Featured Products */
.featured-products-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    margin-top: 1.5rem;
}

.featured-product-card {
    background: var(--background);
    border-radius: var(--radius);
    overflow: hidden;
    transition: all 0.3s ease;
}

.featured-product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.featured-product-card a {
    display: block;
    text-decoration: none;
    color: var(--foreground);
}

.featured-product-card .product-image {
    width: 100%;
    height: 100px;
    overflow: hidden;
}

.featured-product-card .product-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.featured-product-card:hover .product-image img {
    transform: scale(1.1);
}

.product-info {
    padding: 1rem;
}

.product-name {
    font-size: 0.9rem;
    font-weight: 500;
    margin-bottom: 0.5rem;
    color: var(--foreground);
}

.product-price {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--primary);
}

/* Animations */
@keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
        transform: translateY(0);
    }
    40% {
        transform: translateY(-10px);
    }
    60% {
        transform: translateY(-5px);
    }
}

/* Responsive Design */
@media (max-width: 768px) {
    .error-404-content {
        grid-template-columns: 1fr;
        gap: 2rem;
        padding: 2rem;
        text-align: center;
    }
    
    .error-code {
        font-size: 6rem;
    }
    
    .error-icon {
        font-size: 3rem;
    }
    
    .error-title {
        font-size: 2rem;
    }
    
    .error-actions {
        flex-direction: column;
        align-items: center;
    }
    
    .error-404-help {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
    
    .help-section {
        padding: 1.5rem;
    }
    
    .featured-products-grid {
        grid-template-columns: 1fr;
    }
    
    .popular-links a {
        justify-content: center;
    }
}

@media (max-width: 480px) {
    .error-code {
        font-size: 4rem;
    }
    
    .error-icon {
        font-size: 2rem;
    }
    
    .error-title {
        font-size: 1.5rem;
    }
    
    .error-message {
        font-size: 1rem;
    }
}
</style>

<?php get_footer(); ?>