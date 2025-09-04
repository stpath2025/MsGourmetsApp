    </div><!-- #content -->

    <footer id="colophon" class="site-footer">
        <div class="container">
            <div class="footer-content">
                
                <!-- Footer Column 1 -->
                <div class="footer-section">
                    <?php if (is_active_sidebar('footer-1')) : ?>
                        <?php dynamic_sidebar('footer-1'); ?>
                    <?php else : ?>
                        <h3><?php esc_html_e('MS Gourmets', 'ms-gourmets'); ?></h3>
                        <p><?php esc_html_e('Cookies artisanaux de Valenciennes, préparés avec amour et des ingrédients de qualité.', 'ms-gourmets'); ?></p>
                        
                        <!-- Social Media Links -->
                        <div class="social-links">
                            <a href="#" class="social-link" aria-label="Facebook">
                                <i class="fab fa-facebook"></i>
                            </a>
                            <a href="#" class="social-link" aria-label="Instagram">
                                <i class="fab fa-instagram"></i>
                            </a>
                            <a href="#" class="social-link" aria-label="Twitter">
                                <i class="fab fa-twitter"></i>
                            </a>
                        </div>
                    <?php endif; ?>
                </div>

                <!-- Footer Column 2 -->
                <div class="footer-section">
                    <?php if (is_active_sidebar('footer-2')) : ?>
                        <?php dynamic_sidebar('footer-2'); ?>
                    <?php else : ?>
                        <h3><?php esc_html_e('Liens Rapides', 'ms-gourmets'); ?></h3>
                        <ul class="footer-menu">
                            <li><a href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Accueil', 'ms-gourmets'); ?></a></li>
                            <?php if (function_exists('wc_get_page_permalink')) : ?>
                                <li><a href="<?php echo esc_url(wc_get_page_permalink('shop')); ?>"><?php esc_html_e('Boutique', 'ms-gourmets'); ?></a></li>
                                <li><a href="<?php echo esc_url(wc_get_page_permalink('myaccount')); ?>"><?php esc_html_e('Mon Compte', 'ms-gourmets'); ?></a></li>
                                <li><a href="<?php echo esc_url(wc_get_page_permalink('cart')); ?>"><?php esc_html_e('Panier', 'ms-gourmets'); ?></a></li>
                            <?php endif; ?>
                            <?php
                            $contact_page = get_page_by_path('contact');
                            if ($contact_page) : ?>
                                <li><a href="<?php echo esc_url(get_permalink($contact_page->ID)); ?>"><?php esc_html_e('Contact', 'ms-gourmets'); ?></a></li>
                            <?php endif; ?>
                        </ul>
                    <?php endif; ?>
                </div>

                <!-- Footer Column 3 -->
                <div class="footer-section">
                    <?php if (is_active_sidebar('footer-3')) : ?>
                        <?php dynamic_sidebar('footer-3'); ?>
                    <?php else : ?>
                        <h3><?php esc_html_e('Contact', 'ms-gourmets'); ?></h3>
                        <div class="contact-info">
                            <?php if (get_theme_mod('phone_number')) : ?>
                                <p>
                                    <i class="fas fa-phone"></i>
                                    <a href="tel:<?php echo esc_attr(str_replace(' ', '', get_theme_mod('phone_number'))); ?>">
                                        <?php echo esc_html(get_theme_mod('phone_number')); ?>
                                    </a>
                                </p>
                            <?php endif; ?>
                            
                            <?php if (get_theme_mod('email_address')) : ?>
                                <p>
                                    <i class="fas fa-envelope"></i>
                                    <a href="mailto:<?php echo esc_attr(get_theme_mod('email_address')); ?>">
                                        <?php echo esc_html(get_theme_mod('email_address')); ?>
                                    </a>
                                </p>
                            <?php endif; ?>
                            
                            <?php if (get_theme_mod('address')) : ?>
                                <p>
                                    <i class="fas fa-map-marker-alt"></i>
                                    <?php echo esc_html(get_theme_mod('address')); ?>
                                </p>
                            <?php endif; ?>
                        </div>
                        
                        <!-- Store Hours -->
                        <div class="store-hours">
                            <h4><?php esc_html_e('Horaires', 'ms-gourmets'); ?></h4>
                            <p><?php esc_html_e('Lun - Sam: 9h00 - 19h00', 'ms-gourmets'); ?></p>
                            <p><?php esc_html_e('Dimanche: 10h00 - 17h00', 'ms-gourmets'); ?></p>
                        </div>
                    <?php endif; ?>
                </div>
            </div>

            <div class="footer-bottom">
                <p>&copy; <?php echo date('Y'); ?> <?php bloginfo('name'); ?>. <?php esc_html_e('Tous droits réservés.', 'ms-gourmets'); ?></p>
                <p><?php esc_html_e('Cookies artisanaux de Valenciennes - Fait avec', 'ms-gourmets'); ?> <i class="fas fa-heart" style="color: var(--primary);"></i> <?php esc_html_e('en France', 'ms-gourmets'); ?></p>
            </div>
        </div>
    </footer>

</div><!-- #page -->

<?php wp_footer(); ?>

<style>
/* Footer specific styles */
.footer-content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    margin-bottom: 2rem;
}

.footer-section h3,
.footer-section h4 {
    color: var(--primary);
    margin-bottom: 1rem;
    font-family: var(--font-serif);
}

.footer-menu {
    list-style: none;
    padding: 0;
}

.footer-menu li {
    margin-bottom: 0.5rem;
}

.footer-menu a {
    color: var(--background);
    text-decoration: none;
    transition: color 0.3s ease;
}

.footer-menu a:hover {
    color: var(--primary);
}

.social-links {
    display: flex;
    gap: 1rem;
    margin-top: 1rem;
}

.social-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background-color: var(--primary);
    color: white;
    border-radius: 50%;
    text-decoration: none;
    transition: all 0.3s ease;
}

.social-link:hover {
    background-color: var(--accent);
    transform: translateY(-2px);
}

.contact-info p {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
}

.contact-info i {
    color: var(--primary);
    width: 16px;
}

.contact-info a {
    color: var(--background);
    text-decoration: none;
}

.contact-info a:hover {
    color: var(--primary);
}

.store-hours {
    margin-top: 1.5rem;
}

.store-hours p {
    margin-bottom: 0.25rem;
    font-size: 0.9rem;
}

.footer-bottom {
    text-align: center;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 0.9rem;
}

.footer-bottom p {
    margin-bottom: 0.5rem;
}

/* Mobile menu styles */
.mobile-menu-toggle {
    display: none;
}

@media (max-width: 768px) {
    .main-navigation {
        display: none;
    }
    
    .mobile-menu-toggle {
        display: inline-flex;
    }
    
    .header-actions {
        gap: 0.5rem;
    }
    
    .footer-content {
        grid-template-columns: 1fr;
        text-align: center;
    }
}

/* Cart icon styles */
.cart-icon {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    color: var(--foreground);
    text-decoration: none;
    transition: color 0.3s ease;
}

.cart-icon:hover {
    color: var(--primary);
}

.cart-count {
    position: absolute;
    top: -8px;
    right: -8px;
    background-color: var(--primary);
    color: white;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: 600;
}
</style>

</body>
</html>