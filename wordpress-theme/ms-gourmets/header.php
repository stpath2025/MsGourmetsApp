<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site">
    <a class="skip-link screen-reader-text" href="#primary"><?php esc_html_e('Skip to content', 'ms-gourmets'); ?></a>

    <header id="masthead" class="site-header">
        <div class="container">
            <nav class="header-nav">
                <!-- Logo -->
                <div class="logo">
                    <?php if (has_custom_logo()) : ?>
                        <?php the_custom_logo(); ?>
                    <?php else : ?>
                        <a href="<?php echo esc_url(home_url('/')); ?>" rel="home">
                            <h1 class="site-title"><?php bloginfo('name'); ?></h1>
                        </a>
                    <?php endif; ?>
                </div>

                <!-- Main Navigation -->
                <div class="main-navigation">
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'primary',
                        'menu_id'        => 'primary-menu',
                        'menu_class'     => 'main-nav',
                        'container'      => false,
                        'fallback_cb'    => 'ms_gourmets_default_menu',
                    ));
                    ?>
                </div>

                <!-- Header Actions -->
                <div class="header-actions">
                    <!-- Account Button -->
                    <?php if (is_user_logged_in()) : ?>
                        <a href="<?php echo esc_url(wc_get_page_permalink('myaccount')); ?>" class="btn btn-outline">
                            <i class="fas fa-user"></i>
                            <span><?php esc_html_e('Mon Compte', 'ms-gourmets'); ?></span>
                        </a>
                    <?php else : ?>
                        <a href="<?php echo esc_url(wc_get_page_permalink('myaccount')); ?>" class="btn btn-outline">
                            <i class="fas fa-user"></i>
                            <span><?php esc_html_e('Se Connecter', 'ms-gourmets'); ?></span>
                        </a>
                    <?php endif; ?>

                    <!-- Cart Icon -->
                    <?php if (function_exists('ms_gourmets_cart_icon')) : ?>
                        <?php ms_gourmets_cart_icon(); ?>
                    <?php endif; ?>

                    <!-- Mobile Menu Toggle -->
                    <button class="mobile-menu-toggle btn btn-outline" aria-controls="primary-menu" aria-expanded="false">
                        <i class="fas fa-bars"></i>
                        <span class="screen-reader-text"><?php esc_html_e('Menu', 'ms-gourmets'); ?></span>
                    </button>
                </div>
            </nav>
        </div>
    </header>

    <div id="content" class="site-content">
        
<?php
// Default menu fallback
function ms_gourmets_default_menu() {
    echo '<ul class="main-nav">';
    echo '<li><a href="' . esc_url(home_url('/')) . '">' . esc_html__('Accueil', 'ms-gourmets') . '</a></li>';
    if (function_exists('wc_get_page_permalink')) {
        echo '<li><a href="' . esc_url(wc_get_page_permalink('shop')) . '">' . esc_html__('Boutique', 'ms-gourmets') . '</a></li>';
    }
    
    // Look for contact page
    $contact_page = get_page_by_path('contact');
    if ($contact_page) {
        echo '<li><a href="' . esc_url(get_permalink($contact_page->ID)) . '">' . esc_html__('Contact', 'ms-gourmets') . '</a></li>';
    }
    echo '</ul>';
}
?>