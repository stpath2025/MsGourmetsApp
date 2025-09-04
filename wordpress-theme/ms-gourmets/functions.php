<?php
/**
 * MS Gourmets Theme Functions
 * 
 * @package MS_Gourmets
 * @since 1.0.0
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Theme Setup
 */
function ms_gourmets_setup() {
    // Add theme support for various features
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo', array(
        'height'      => 100,
        'width'       => 300,
        'flex-height' => true,
        'flex-width'  => true,
    ));
    add_theme_support('title-tag');
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ));
    add_theme_support('customize-selective-refresh-widgets');
    add_theme_support('responsive-embeds');
    
    // WooCommerce support
    add_theme_support('woocommerce');
    add_theme_support('wc-product-gallery-zoom');
    add_theme_support('wc-product-gallery-lightbox');
    add_theme_support('wc-product-gallery-slider');
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'ms-gourmets'),
        'footer'  => __('Footer Menu', 'ms-gourmets'),
    ));
}
add_action('after_setup_theme', 'ms_gourmets_setup');

/**
 * Enqueue Scripts and Styles
 */
function ms_gourmets_scripts() {
    // Main stylesheet
    wp_enqueue_style('ms-gourmets-style', get_stylesheet_uri(), array(), '1.0.0');
    
    // Font Awesome for icons
    wp_enqueue_style('font-awesome', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css', array(), '6.0.0');
    
    // Main JavaScript
    wp_enqueue_script('ms-gourmets-main', get_template_directory_uri() . '/assets/js/main.js', array('jquery'), '1.0.0', true);
    
    // Localize script for AJAX
    wp_localize_script('ms-gourmets-main', 'ms_gourmets_ajax', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce'    => wp_create_nonce('ms_gourmets_nonce'),
    ));
    
    // Load comment reply script if needed
    if (is_singular() && comments_open() && get_option('thread_comments')) {
        wp_enqueue_script('comment-reply');
    }
}
add_action('wp_enqueue_scripts', 'ms_gourmets_scripts');

/**
 * Custom Post Types and Taxonomies
 */
function ms_gourmets_init() {
    // Featured Product post type for homepage
    register_post_type('featured_product', array(
        'labels' => array(
            'name'          => __('Featured Products', 'ms-gourmets'),
            'singular_name' => __('Featured Product', 'ms-gourmets'),
        ),
        'public'      => true,
        'has_archive' => false,
        'supports'    => array('title', 'editor', 'thumbnail'),
        'menu_icon'   => 'dashicons-star-filled',
    ));
}
add_action('init', 'ms_gourmets_init');

/**
 * Widget Areas
 */
function ms_gourmets_widgets_init() {
    register_sidebar(array(
        'name'          => __('Footer Column 1', 'ms-gourmets'),
        'id'            => 'footer-1',
        'description'   => __('Add widgets here to appear in the first footer column.', 'ms-gourmets'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ));
    
    register_sidebar(array(
        'name'          => __('Footer Column 2', 'ms-gourmets'),
        'id'            => 'footer-2',
        'description'   => __('Add widgets here to appear in the second footer column.', 'ms-gourmets'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ));
    
    register_sidebar(array(
        'name'          => __('Footer Column 3', 'ms-gourmets'),
        'id'            => 'footer-3',
        'description'   => __('Add widgets here to appear in the third footer column.', 'ms-gourmets'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ));
}
add_action('widgets_init', 'ms_gourmets_widgets_init');

/**
 * WooCommerce Customizations
 */

// Remove WooCommerce default styles
add_filter('woocommerce_enqueue_styles', '__return_empty_array');

// Custom WooCommerce product loop
remove_action('woocommerce_before_shop_loop_item', 'woocommerce_template_loop_product_link_open', 10);
remove_action('woocommerce_after_shop_loop_item', 'woocommerce_template_loop_product_link_close', 5);
remove_action('woocommerce_shop_loop_item_title', 'woocommerce_template_loop_product_title', 10);

// Custom product title with link
function ms_gourmets_product_title() {
    global $product;
    echo '<h3 class="product-title"><a href="' . get_permalink() . '">' . get_the_title() . '</a></h3>';
}
add_action('woocommerce_shop_loop_item_title', 'ms_gourmets_product_title', 10);

// Customize cart icon in header
function ms_gourmets_cart_icon() {
    if (function_exists('WC')) {
        $cart_count = WC()->cart->get_cart_contents_count();
        $cart_url = wc_get_cart_url();
        
        echo '<a href="' . esc_url($cart_url) . '" class="cart-icon">';
        echo '<i class="fas fa-shopping-bag"></i>';
        if ($cart_count > 0) {
            echo '<span class="cart-count">' . $cart_count . '</span>';
        }
        echo '</a>';
    }
}

// Add to cart AJAX functionality
function ms_gourmets_add_to_cart() {
    check_ajax_referer('ms_gourmets_nonce', 'nonce');
    
    $product_id = intval($_POST['product_id']);
    $quantity = intval($_POST['quantity']);
    
    if ($product_id && $quantity) {
        $result = WC()->cart->add_to_cart($product_id, $quantity);
        
        if ($result) {
            wp_send_json_success(array(
                'message' => __('Product added to cart!', 'ms-gourmets'),
                'cart_count' => WC()->cart->get_cart_contents_count(),
            ));
        } else {
            wp_send_json_error(array(
                'message' => __('Error adding product to cart.', 'ms-gourmets'),
            ));
        }
    }
    
    wp_die();
}
add_action('wp_ajax_add_to_cart', 'ms_gourmets_add_to_cart');
add_action('wp_ajax_nopriv_add_to_cart', 'ms_gourmets_add_to_cart');

/**
 * Customizer Settings
 */
function ms_gourmets_customizer($wp_customize) {
    // Hero Section
    $wp_customize->add_section('hero_section', array(
        'title'    => __('Hero Section', 'ms-gourmets'),
        'priority' => 30,
    ));
    
    $wp_customize->add_setting('hero_title', array(
        'default'           => __('Cookies Artisanaux de Valenciennes', 'ms-gourmets'),
        'sanitize_callback' => 'sanitize_text_field',
    ));
    
    $wp_customize->add_control('hero_title', array(
        'label'   => __('Hero Title', 'ms-gourmets'),
        'section' => 'hero_section',
        'type'    => 'text',
    ));
    
    $wp_customize->add_setting('hero_subtitle', array(
        'default'           => __('Découvrez nos délicieux cookies artisanaux, préparés avec amour dans notre atelier de Valenciennes.', 'ms-gourmets'),
        'sanitize_callback' => 'sanitize_textarea_field',
    ));
    
    $wp_customize->add_control('hero_subtitle', array(
        'label'   => __('Hero Subtitle', 'ms-gourmets'),
        'section' => 'hero_section',
        'type'    => 'textarea',
    ));
    
    // Contact Information
    $wp_customize->add_section('contact_info', array(
        'title'    => __('Contact Information', 'ms-gourmets'),
        'priority' => 35,
    ));
    
    $wp_customize->add_setting('phone_number', array(
        'default'           => '+33 3 27 XX XX XX',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    
    $wp_customize->add_control('phone_number', array(
        'label'   => __('Phone Number', 'ms-gourmets'),
        'section' => 'contact_info',
        'type'    => 'text',
    ));
    
    $wp_customize->add_setting('email_address', array(
        'default'           => 'contact@msgourmets.fr',
        'sanitize_callback' => 'sanitize_email',
    ));
    
    $wp_customize->add_control('email_address', array(
        'label'   => __('Email Address', 'ms-gourmets'),
        'section' => 'contact_info',
        'type'    => 'email',
    ));
    
    $wp_customize->add_setting('address', array(
        'default'           => 'Valenciennes, France',
        'sanitize_callback' => 'sanitize_textarea_field',
    ));
    
    $wp_customize->add_control('address', array(
        'label'   => __('Address', 'ms-gourmets'),
        'section' => 'contact_info',
        'type'    => 'textarea',
    ));
}
add_action('customize_register', 'ms_gourmets_customizer');

/**
 * Utility Functions
 */

// Get featured product
function ms_gourmets_get_featured_product() {
    $featured_posts = get_posts(array(
        'post_type'      => 'featured_product',
        'posts_per_page' => 1,
        'post_status'    => 'publish',
    ));
    
    if (!empty($featured_posts)) {
        return $featured_posts[0];
    }
    
    // Fallback to a random product
    $products = wc_get_products(array(
        'limit'  => 1,
        'status' => 'publish',
    ));
    
    return !empty($products) ? $products[0] : null;
}

// Get product categories for homepage
function ms_gourmets_get_product_categories() {
    $categories = get_terms(array(
        'taxonomy'   => 'product_cat',
        'hide_empty' => true,
        'exclude'    => array(get_option('default_product_cat')), // Exclude uncategorized
    ));
    
    return is_wp_error($categories) ? array() : $categories;
}

// Format price in euros
function ms_gourmets_format_price($price) {
    return number_format((float)$price, 2, ',', ' ') . ' €';
}

/**
 * Security Headers
 */
function ms_gourmets_security_headers() {
    if (!is_admin()) {
        header('X-Content-Type-Options: nosniff');
        header('X-Frame-Options: SAMEORIGIN');
        header('X-XSS-Protection: 1; mode=block');
    }
}
add_action('send_headers', 'ms_gourmets_security_headers');

/**
 * Performance Optimizations
 */

// Remove WordPress emoji scripts
remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('wp_print_styles', 'print_emoji_styles');

// Remove unnecessary WordPress features
remove_action('wp_head', 'wp_generator');
remove_action('wp_head', 'wlwmanifest_link');
remove_action('wp_head', 'rsd_link');

// Clean up WordPress head
function ms_gourmets_clean_head() {
    remove_action('wp_head', 'feed_links_extra', 3);
    remove_action('wp_head', 'feed_links', 2);
    remove_action('wp_head', 'index_rel_link');
    remove_action('wp_head', 'start_post_rel_link', 10, 0);
    remove_action('wp_head', 'parent_post_rel_link', 10, 0);
    remove_action('wp_head', 'adjacent_posts_rel_link', 10, 0);
}
add_action('init', 'ms_gourmets_clean_head');