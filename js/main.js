
/* =========================================
   MAIN ENTRY POINT
========================================= */

import { initNavigation } from "./modules/navigation.js";
import { initAnimations } from "./modules/animations.js";
import { initProjectGallery } from "./modules/project-gallery.js";
import { initProjectLightbox } from "./modules/project-lightbox.js";
import { initLoader } from "./modules/loader.js";

// Initialize loader
initLoader();

// Initialize navigation
initNavigation();

// Initialize scroll animations
initAnimations();

// Initialize project gallery
initProjectGallery();

// Initialize project lightbox
initProjectLightbox();
