<?php
/**
 * The template for displaying search results pages
 *
 * @package MS_Gourmets
 * @since 1.0.0
 */

get_header(); ?>

<main id="primary" class="site-main">
    <div class="container">
        
        <header class="search-header">
            <h1 class="page-title">
                <?php
                printf(
                    /* translators: %s: search query. */
                    esc_html__('Résultats pour : %s', 'ms-gourmets'),
                    '<span class="search-query">' . get_search_query() . '</span>'
                );
                ?>
            </h1>
            
            <div class="search-form-wrapper">
                <?php get_search_form(); ?>
            </div>
        </header>

        <?php if (have_posts()) : ?>
            
            <div class="search-results">
                <?php while (have_posts()) : the_post(); ?>
                    
                    <article id="post-<?php the_ID(); ?>" <?php post_class('search-result'); ?>>
                        
                        <?php if (has_post_thumbnail()) : ?>
                            <div class="result-thumbnail">
                                <a href="<?php the_permalink(); ?>">
                                    <?php the_post_thumbnail('medium'); ?>
                                </a>
                            </div>
                        <?php endif; ?>
                        
                        <div class="result-content">
                            <header class="result-header">
                                <div class="result-meta">
                                    <span class="result-type">
                                        <?php 
                                        if (get_post_type() === 'product') {
                                            esc_html_e('Produit', 'ms-gourmets');
                                        } else {
                                            esc_html_e('Article', 'ms-gourmets');
                                        }
                                        ?>
                                    </span>
                                    <span class="result-date">
                                        <?php echo get_the_date(); ?>
                                    </span>
                                </div>
                                
                                <?php the_title('<h2 class="result-title"><a href="' . esc_url(get_permalink()) . '">', '</a></h2>'); ?>
                                
                                <?php if (get_post_type() === 'product') : ?>
                                    <div class="product-price">
                                        <?php
                                        global $product;
                                        if ($product) {
                                            echo $product->get_price_html();
                                        }
                                        ?>
                                    </div>
                                <?php endif; ?>
                            </header>
                            
                            <div class="result-excerpt">
                                <?php the_excerpt(); ?>
                            </div>
                            
                            <div class="result-footer">
                                <a href="<?php the_permalink(); ?>" class="btn btn-outline btn-sm">
                                    <?php 
                                    if (get_post_type() === 'product') {
                                        esc_html_e('Voir le produit', 'ms-gourmets');
                                    } else {
                                        esc_html_e('Lire la suite', 'ms-gourmets');
                                    }
                                    ?>
                                    <i class="fas fa-arrow-right"></i>
                                </a>
                            </div>
                        </div>
                        
                    </article>
                    
                <?php endwhile; ?>
                
                <?php 
                the_posts_pagination(array(
                    'prev_text' => '<i class="fas fa-arrow-left"></i> ' . __('Précédent', 'ms-gourmets'),
                    'next_text' => __('Suivant', 'ms-gourmets') . ' <i class="fas fa-arrow-right"></i>',
                ));
                ?>
            </div>
            
        <?php else : ?>
            
            <div class="no-search-results">
                <div class="no-results-icon">
                    <i class="fas fa-search"></i>
                </div>
                <h2><?php esc_html_e('Aucun résultat trouvé', 'ms-gourmets'); ?></h2>
                <p><?php esc_html_e('Désolé, votre recherche n\'a donné aucun résultat. Essayez avec des mots-clés différents.', 'ms-gourmets'); ?></p>
                
                <div class="search-suggestions">
                    <h3><?php esc_html_e('Suggestions :', 'ms-gourmets'); ?></h3>
                    <ul>
                        <li><?php esc_html_e('Vérifiez l\'orthographe de vos mots-clés', 'ms-gourmets'); ?></li>
                        <li><?php esc_html_e('Essayez des termes plus généraux', 'ms-gourmets'); ?></li>
                        <li><?php esc_html_e('Utilisez moins de mots-clés', 'ms-gourmets'); ?></li>
                    </ul>
                </div>
                
                <div class="popular-products">
                    <h3><?php esc_html_e('Produits populaires', 'ms-gourmets'); ?></h3>
                    <?php
                    $popular_products = wc_get_products(array(
                        'limit' => 4,
                        'orderby' => 'popularity',
                        'status' => 'publish',
                    ));
                    
                    if ($popular_products) : ?>
                        <div class="popular-products-grid">
                            <?php foreach ($popular_products as $product) : ?>
                                <div class="popular-product">
                                    <a href="<?php echo esc_url($product->get_permalink()); ?>">
                                        <?php echo $product->get_image('thumbnail'); ?>
                                        <h4><?php echo esc_html($product->get_name()); ?></h4>
                                        <span class="price"><?php echo $product->get_price_html(); ?></span>
                                    </a>
                                </div>
                            <?php endforeach; ?>
                        </div>
                    <?php endif; ?>
                </div>
            </div>
            
        <?php endif; ?>
        
    </div>
</main>

<style>
/* Search Header */
.search-header {
    text-align: center;
    padding: 3rem 0;
    margin-bottom: 3rem;
    background: var(--card);
    border-radius: var(--radius);
}

.search-header .page-title {
    font-family: var(--font-serif);
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: var(--foreground);
}

.search-query {
    color: var(--primary);
    font-style: italic;
}

.search-form-wrapper {
    max-width: 500px;
    margin: 2rem auto 0;
}

/* Search Results */
.search-results {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.search-result {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 1.5rem;
    background: var(--card);
    border-radius: var(--radius);
    padding: 1.5rem;
    transition: all 0.3s ease;
}

.search-result:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.result-thumbnail {
    width: 150px;
    height: 150px;
    overflow: hidden;
    border-radius: var(--radius);
}

.result-thumbnail img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.search-result:hover .result-thumbnail img {
    transform: scale(1.05);
}

.result-content {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.result-meta {
    display: flex;
    gap: 1rem;
    margin-bottom: 0.5rem;
    font-size: 0.875rem;
    color: var(--muted-foreground);
}

.result-type {
    background: var(--primary);
    color: var(--primary-foreground);
    padding: 0.25rem 0.5rem;
    border-radius: var(--radius);
    font-size: 0.75rem;
    text-transform: uppercase;
    font-weight: 600;
}

.result-title {
    font-family: var(--font-serif);
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
}

.result-title a {
    color: var(--foreground);
    text-decoration: none;
    transition: color 0.3s ease;
}

.result-title a:hover {
    color: var(--primary);
}

.product-price {
    font-size: 1.125rem;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 1rem;
}

.result-excerpt {
    color: var(--muted-foreground);
    line-height: 1.6;
    margin-bottom: 1rem;
}

.result-footer {
    margin-top: auto;
}

.btn-sm {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
}

/* No Search Results */
.no-search-results {
    text-align: center;
    padding: 4rem 2rem;
}

.no-results-icon {
    font-size: 4rem;
    color: var(--muted-foreground);
    margin-bottom: 2rem;
}

.no-search-results h2 {
    font-family: var(--font-serif);
    font-size: 2rem;
    margin-bottom: 1rem;
    color: var(--foreground);
}

.no-search-results p {
    font-size: 1.125rem;
    color: var(--muted-foreground);
    margin-bottom: 3rem;
}

.search-suggestions {
    background: var(--card);
    border-radius: var(--radius);
    padding: 2rem;
    margin: 2rem 0;
    text-align: left;
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
}

.search-suggestions h3 {
    font-family: var(--font-serif);
    margin-bottom: 1rem;
    color: var(--primary);
}

.search-suggestions ul {
    list-style: none;
    padding: 0;
}

.search-suggestions li {
    padding: 0.5rem 0;
    color: var(--muted-foreground);
}

.search-suggestions li:before {
    content: '→';
    color: var(--primary);
    margin-right: 0.5rem;
}

/* Popular Products */
.popular-products {
    margin-top: 3rem;
}

.popular-products h3 {
    font-family: var(--font-serif);
    font-size: 1.5rem;
    margin-bottom: 2rem;
    color: var(--foreground);
}

.popular-products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1.5rem;
    max-width: 600px;
    margin: 0 auto;
}

.popular-product {
    text-align: center;
}

.popular-product a {
    display: block;
    text-decoration: none;
    color: var(--foreground);
    transition: all 0.3s ease;
}

.popular-product a:hover {
    transform: translateY(-4px);
}

.popular-product img {
    width: 100%;
    height: 120px;
    object-fit: cover;
    border-radius: var(--radius);
    margin-bottom: 0.5rem;
}

.popular-product h4 {
    font-size: 0.9rem;
    margin-bottom: 0.25rem;
    color: var(--foreground);
}

.popular-product .price {
    font-weight: 600;
    color: var(--primary);
}

/* Responsive Design */
@media (max-width: 768px) {
    .search-result {
        grid-template-columns: 1fr;
        text-align: center;
    }
    
    .result-thumbnail {
        width: 100%;
        height: 200px;
        margin: 0 auto;
    }
    
    .search-header .page-title {
        font-size: 1.75rem;
    }
    
    .popular-products-grid {
        grid-template-columns: repeat(2, 1fr);
    }
    
    .result-meta {
        justify-content: center;
    }
}
</style>

<?php get_footer(); ?>