<?php
/**
 * The main template file
 *
 * @package MS_Gourmets
 * @since 1.0.0
 */

get_header(); ?>

<main id="primary" class="site-main">
    <div class="container">
        
        <?php if (have_posts()) : ?>
            
            <?php if (is_home() && !is_front_page()) : ?>
                <header class="page-header">
                    <h1 class="page-title"><?php single_post_title(); ?></h1>
                </header>
            <?php endif; ?>
            
            <div class="posts-container">
                <?php while (have_posts()) : the_post(); ?>
                    
                    <article id="post-<?php the_ID(); ?>" <?php post_class('post-card'); ?>>
                        
                        <?php if (has_post_thumbnail()) : ?>
                            <div class="post-thumbnail">
                                <a href="<?php the_permalink(); ?>" aria-hidden="true" tabindex="-1">
                                    <?php the_post_thumbnail('large'); ?>
                                </a>
                            </div>
                        <?php endif; ?>
                        
                        <div class="post-content">
                            <header class="post-header">
                                <?php
                                if (is_singular()) :
                                    the_title('<h1 class="post-title">', '</h1>');
                                else :
                                    the_title('<h2 class="post-title"><a href="' . esc_url(get_permalink()) . '">', '</a></h2>');
                                endif;
                                ?>
                                
                                <?php if (!is_page()) : ?>
                                    <div class="post-meta">
                                        <span class="post-date">
                                            <i class="fas fa-calendar"></i>
                                            <?php echo get_the_date(); ?>
                                        </span>
                                        <span class="post-author">
                                            <i class="fas fa-user"></i>
                                            <?php the_author(); ?>
                                        </span>
                                        <?php if (has_category()) : ?>
                                            <span class="post-categories">
                                                <i class="fas fa-folder"></i>
                                                <?php the_category(', '); ?>
                                            </span>
                                        <?php endif; ?>
                                    </div>
                                <?php endif; ?>
                            </header>
                            
                            <div class="post-excerpt">
                                <?php
                                if (is_singular()) :
                                    the_content();
                                    
                                    wp_link_pages(array(
                                        'before' => '<div class="page-links">' . esc_html__('Pages:', 'ms-gourmets'),
                                        'after'  => '</div>',
                                    ));
                                else :
                                    the_excerpt();
                                endif;
                                ?>
                            </div>
                            
                            <?php if (!is_singular()) : ?>
                                <div class="post-footer">
                                    <a href="<?php the_permalink(); ?>" class="btn btn-outline">
                                        <?php esc_html_e('Lire la suite', 'ms-gourmets'); ?>
                                        <i class="fas fa-arrow-right"></i>
                                    </a>
                                </div>
                            <?php endif; ?>
                        </div>
                        
                    </article>
                    
                <?php endwhile; ?>
                
                <!-- Pagination -->
                <?php 
                the_posts_pagination(array(
                    'prev_text' => '<i class="fas fa-arrow-left"></i> ' . __('Précédent', 'ms-gourmets'),
                    'next_text' => __('Suivant', 'ms-gourmets') . ' <i class="fas fa-arrow-right"></i>',
                    'before_page_number' => '<span class="screen-reader-text">' . __('Page', 'ms-gourmets') . ' </span>',
                ));
                ?>
            </div>
            
        <?php else : ?>
            
            <section class="no-results">
                <header class="page-header">
                    <h1 class="page-title"><?php esc_html_e('Aucun contenu trouvé', 'ms-gourmets'); ?></h1>
                </header>
                
                <div class="page-content">
                    <?php if (is_home() && current_user_can('publish_posts')) : ?>
                        
                        <p><?php
                        printf(
                            wp_kses(
                                __('Prêt à publier votre premier article ? <a href="%1$s">Commencer ici</a>.', 'ms-gourmets'),
                                array(
                                    'a' => array(
                                        'href' => array(),
                                    ),
                                )
                            ),
                            esc_url(admin_url('post-new.php'))
                        );
                        ?></p>
                        
                    <?php elseif (is_search()) : ?>
                        
                        <p><?php esc_html_e('Désolé, aucun résultat trouvé pour votre recherche. Essayez avec des mots-clés différents.', 'ms-gourmets'); ?></p>
                        <?php get_search_form(); ?>
                        
                    <?php else : ?>
                        
                        <p><?php esc_html_e('Il semblerait que nous ne puissions pas trouver ce que vous cherchez. Peut-être qu\'une recherche pourrait vous aider.', 'ms-gourmets'); ?></p>
                        <?php get_search_form(); ?>
                        
                    <?php endif; ?>
                </div>
            </section>
            
        <?php endif; ?>
        
    </div>
</main>

<style>
/* Posts Container */
.posts-container {
    margin: 2rem 0;
}

.post-card {
    background: var(--card);
    border-radius: var(--radius);
    overflow: hidden;
    margin-bottom: 3rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
}

.post-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.post-thumbnail {
    position: relative;
    overflow: hidden;
}

.post-thumbnail img {
    width: 100%;
    height: 300px;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.post-card:hover .post-thumbnail img {
    transform: scale(1.05);
}

.post-content {
    padding: 2rem;
}

.post-title {
    font-family: var(--font-serif);
    font-size: 1.75rem;
    margin-bottom: 1rem;
    line-height: 1.3;
}

.post-title a {
    color: var(--foreground);
    text-decoration: none;
    transition: color 0.3s ease;
}

.post-title a:hover {
    color: var(--primary);
}

.post-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 1rem;
    font-size: 0.9rem;
    color: var(--muted-foreground);
}

.post-meta span {
    display: flex;
    align-items: center;
    gap: 0.25rem;
}

.post-meta i {
    font-size: 0.8rem;
}

.post-excerpt {
    line-height: 1.6;
    color: var(--foreground);
}

.post-excerpt p:last-child {
    margin-bottom: 0;
}

.post-footer {
    margin-top: 2rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border);
}

/* Page Header */
.page-header {
    text-align: center;
    margin: 3rem 0;
}

.page-title {
    font-family: var(--font-serif);
    font-size: 2.5rem;
    color: var(--foreground);
}

/* No Results */
.no-results {
    text-align: center;
    padding: 4rem 2rem;
}

.page-content {
    max-width: 600px;
    margin: 2rem auto 0;
}

/* Pagination */
.pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    margin: 3rem 0;
    list-style: none;
    padding: 0;
}

.page-numbers {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 40px;
    height: 40px;
    padding: 0.5rem;
    background: var(--background);
    color: var(--foreground);
    text-decoration: none;
    border-radius: var(--radius);
    border: 1px solid var(--border);
    transition: all 0.3s ease;
}

.page-numbers:hover,
.page-numbers.current {
    background: var(--primary);
    color: var(--primary-foreground);
    border-color: var(--primary);
}

.page-numbers.dots {
    background: transparent;
    border: none;
    cursor: default;
}

.page-numbers.prev,
.page-numbers.next {
    padding: 0.5rem 1rem;
}

/* Search Form */
.search-form {
    display: flex;
    max-width: 400px;
    margin: 2rem auto;
    gap: 0.5rem;
}

.search-field {
    flex: 1;
    padding: 0.75rem;
    border: 2px solid var(--border);
    border-radius: var(--radius);
    font-size: 1rem;
}

.search-field:focus {
    outline: none;
    border-color: var(--primary);
}

.search-submit {
    padding: 0.75rem 1.5rem;
    background: var(--primary);
    color: var(--primary-foreground);
    border: none;
    border-radius: var(--radius);
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.search-submit:hover {
    background: var(--accent);
}

/* Page Links (for multi-page posts) */
.page-links {
    margin-top: 2rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border);
}

.page-links a {
    display: inline-block;
    padding: 0.5rem 1rem;
    margin: 0 0.25rem;
    background: var(--primary);
    color: var(--primary-foreground);
    text-decoration: none;
    border-radius: var(--radius);
    transition: background-color 0.3s ease;
}

.page-links a:hover {
    background: var(--accent);
}

/* Responsive Design */
@media (max-width: 768px) {
    .post-content {
        padding: 1.5rem;
    }
    
    .post-title {
        font-size: 1.5rem;
    }
    
    .post-meta {
        flex-direction: column;
        gap: 0.5rem;
    }
    
    .page-title {
        font-size: 2rem;
    }
    
    .search-form {
        flex-direction: column;
    }
}
</style>

<?php get_footer(); ?>