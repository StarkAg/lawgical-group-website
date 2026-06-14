import { PRACTICE_PREVIEWS } from '@/lib/data';
import React, { useState, useEffect, useRef } from 'react';
// About (with timeline & leadership spotlight) + Practice Areas (with image reveal cards)
// Exports: AboutPage, PracticePage

const MILESTONES = [
  { 
    year: '2004', 
    title: 'Founded in Dubai', 
    titleZh: 'åˆ›ç«‹äºŽè¿ªæ‹œ',
    desc: 'Lawgical Group established as a boutique corporate advisory practice in the heart of Dubai.',
    descZh: 'Lawgical Group æˆç«‹äºŽè¿ªæ‹œå¸‚ä¸­å¿ƒï¼Œæœ€åˆæ˜¯ä¸€å®¶ç²¾å“å…¬å¸é¡¾é—®äº‹åŠ¡æ‰€ã€‚'
  },
  { 
    year: '2008', 
    title: 'Regional Expansion', 
    titleZh: 'åŒºåŸŸæ‹“å±•',
    desc: 'Extended our services to serve clients across the GCC, building a cross-border transactions practice.',
    descZh: 'ä¸šåŠ¡å»¶ä¼¸è‡³æœåŠ¡æ•´ä¸ªæµ·åˆä¼šåœ°åŒºçš„å®¢æˆ·ï¼Œå»ºç«‹èµ·è·¨å¢ƒäº¤æ˜“æœåŠ¡ä¸šåŠ¡ã€‚'
  },
  { 
    year: '2012', 
    title: 'Litigation Practice Launched', 
    titleZh: 'æŽ¨å‡ºè¯‰è®¼ä¸šåŠ¡',
    desc: 'Expanded into commercial litigation and international arbitration, representing clients in DIAC and ICC proceedings.',
    descZh: 'ä¸šåŠ¡æ‰©å±•è‡³å•†ä¸šè¯‰è®¼ä¸Žå›½é™…ä»²è£ï¼Œä»£è¡¨å®¢æˆ·å‚ä¸Ž DIAC å’Œ ICC ä»²è£ç¨‹åºã€‚'
  },
  { 
    year: '2016', 
    title: 'DIFC & ADGM Expertise', 
    titleZh: 'DIFC ä¸Ž ADGM ä¸“ä¸šçŸ¥è¯†',
    desc: 'Developed specialist capabilities advising clients in the DIFC and Abu Dhabi Global Market jurisdictions.',
    descZh: 'å»ºç«‹èµ·åœ¨è¿ªæ‹œå›½é™…é‡‘èžä¸­å¿ƒï¼ˆDIFCï¼‰å’Œé˜¿å¸ƒæ‰Žæ¯”å…¨çƒå¸‚åœºï¼ˆADGMï¼‰å¸æ³•ç®¡è¾–åŒºä¸ºå®¢æˆ·æä¾›æœåŠ¡çš„é«˜æ°´å¹³ä¸“ä¸šèƒ½åŠ›ã€‚'
  },
  { 
    year: '2020', 
    title: 'Digital & Regulatory Advisory', 
    titleZh: 'æ•°å­—ä¸Žç›‘ç®¡å’¨è¯¢',
    desc: 'Launched a dedicated regulatory and compliance practice to serve the UAE\'s fast-evolving technology and fintech sector.',
    descZh: 'æŽ¨å‡ºä¸“é—¨çš„ç›‘ç®¡ä¸Žåˆè§„ä¸šåŠ¡ï¼ŒæœåŠ¡äºŽé˜¿è”é…‹å¿«é€Ÿå‘å±•çš„ç§‘æŠ€ä¸Žé‡‘èžç§‘æŠ€è¡Œä¸šã€‚'
  },
  { 
    year: '2024', 
    title: 'Two Decades of Excellence', 
    titleZh: 'å“è¶ŠäºŒåè½½',
    desc: 'Celebrating 20 years of trusted legal counsel, with 200+ corporate clients across the UAE and GCC.',
    descZh: 'åº†ç¥æä¾›ä¿¡èµ–æ³•å¾‹æœåŠ¡ 20 å‘¨å¹´ï¼Œåœ¨é˜¿è”é…‹å’Œæµ·åˆä¼šåœ°åŒºæ‹¥æœ‰ 200 å¤šå®¶ä¼ä¸šå®¢æˆ·ã€‚'
  },
];

const PRACTICE_IMAGES = {
  1: '/images/insights/corporate_law.png',
  2: '/images/insights/transactions.png',
  3: '/images/insights/corporate_law.png',
  4: '/images/insights/corporate_law.png',
  5: '/images/insights/employment.png',
  6: '/images/insights/arbitration.png',
  7: '/images/insights/arbitration.png',
  8: '/images/insights/real_estate.png',
  9: '/images/insights/regulatory.png',
  10: '/images/insights/transactions.png',
  11: '/images/insights/regulatory.png',
  12: '/images/insights/corporate_law.png',
  13: '/images/insights/transactions.png',
  14: '/images/insights/corporate_law.png',
  15: '/images/insights/arbitration.png',
  16: '/images/insights/corporate_law.png',
};

const JOURNEY_PILLARS = [
  {
    step: '01',
    nameEn: 'TRUST',
    nameAr: 'Ø§Ù„Ø«Ù‚Ø©',
    nameZh: 'ä¿¡ä»»',
    subEn: 'The Foundation of Counsel',
    subAr: 'Ø£Ø³Ø§Ø³ Ø§Ù„Ø§Ø³ØªØ´Ø§Ø±Ø©',
    subZh: 'é¡¾é—®çš„åŸºçŸ³',
    descEn: 'For over twenty years, we have built relationships on absolute confidentiality, clear alignment, and deep trust. Every legal strategy begins with a shared commitment.',
    descAr: 'Ø¹Ù„Ù‰ Ù…Ø¯Ù‰ Ø£ÙƒØ«Ø± Ù…Ù† Ø¹Ø´Ø±ÙŠÙ† Ø¹Ø§Ù…Ø§Ù‹ØŒ Ø¨Ù†ÙŠÙ†Ø§ Ø¹Ù„Ø§Ù‚Ø§ØªÙ†Ø§ Ø¹Ù„Ù‰ Ø§Ù„Ø³Ø±ÙŠØ© Ø§Ù„Ù…Ø·Ù„Ù‚Ø© ÙˆØ§Ù„Ù†Ø²Ø§Ù‡Ø© ÙˆØ§Ù„Ø¹Ù…Ù„ Ø§Ù„Ø¯Ø¤ÙˆØ¨. ÙÙƒÙ„ Ø§Ø³ØªØ±Ø§ØªÙŠØ¬ÙŠØ© Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© ØªØ¨Ø¯Ø£ Ø¨Ø§Ù„ØªØ²Ø§Ù… Ù…Ø´ØªØ±Ùƒ ÙˆØ«Ù‚Ø© Ù…ØªØ¨Ø§Ø¯Ù„Ø©.',
    descZh: 'äºŒåå¤šå¹´æ¥ï¼Œæˆ‘ä»¬å§‹ç»ˆåœ¨ç»å¯¹ä¿å¯†ã€é«˜åº¦ååŒä¸Žæ·±åŽšä¿¡ä»»çš„åŸºç¡€ä¸Šå»ºç«‹åˆä½œå…³ç³»ã€‚æ¯ä¸€é¡¹æ³•å¾‹ç­–ç•¥éƒ½å§‹äºŽå…±åŒçš„æ‰¿è¯ºã€‚'
  },
  {
    step: '02',
    nameEn: 'EXPERTISE',
    nameAr: 'Ø§Ù„Ø®Ø¨Ø±Ø©',
    nameZh: 'ä¸“ä¸š',
    subEn: 'Mastery of the Legal Landscape',
    subAr: 'Ø§Ù„ØªÙ…ÙƒÙ† Ù…Ù† Ø§Ù„Ù…Ø´Ù‡Ø¯ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ',
    subZh: 'ç²¾é€šæ³•å¾‹ç‰ˆå›¾',
    descEn: 'Across 16 practice areas and two jurisdictions, our advocates bring court-certified authority and deep regulatory insight to protect your commercial interests.',
    descAr: 'ÙÙŠ 16 Ù…Ø¬Ø§Ù„ Ù…Ù…Ø§Ø±Ø³Ø© ÙˆØ¶Ù…Ù† Ù†Ø·Ø§Ù‚ÙŠÙ† Ù‚Ø¶Ø§Ø¦ÙŠÙŠÙ†ØŒ ÙŠÙ‚Ø¯Ù… Ù…Ø­Ø§Ù…ÙˆÙ†Ø§ Ù…Ø³ØªÙˆÙŠØ§Øª Ø§Ø³ØªØ«Ù†Ø§Ø¦ÙŠØ© Ù…Ù† Ø§Ù„Ø®Ø¨Ø±Ø© ÙˆØ§Ù„Ø¹Ù…Ù‚ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ Ù„Ø­Ù…Ø§ÙŠØ© Ù…ØµØ§Ù„Ø­Ùƒ Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ©.',
    descZh: 'åœ¨ 16 ä¸ªä¸šåŠ¡é¢†åŸŸå’Œä¸¤ä¸ªå¸æ³•ç®¡è¾–åŒºå†…ï¼Œæˆ‘ä»¬çš„å¾‹å¸ˆå‡­å€Ÿæ³•é™¢è®¤è¯çš„æƒå¨å’Œæ·±åŽšçš„ç›‘ç®¡æ´žå¯ŸåŠ›ä¿æŠ¤æ‚¨çš„å•†ä¸šåˆ©ç›Šã€‚'
  },
  {
    step: '03',
    nameEn: 'STRATEGY',
    nameAr: 'Ø§Ù„Ø§Ø³ØªØ±Ø§ØªÙŠØ¬ÙŠØ©',
    nameZh: 'æˆ˜ç•¥',
    subEn: 'Precision in Execution',
    subAr: 'Ø§Ù„Ø¯Ù‚Ø© ÙÙŠ Ø§Ù„ØªÙ†ÙÙŠØ°',
    subZh: 'ç²¾å‡†æ‰§è¡Œ',
    descEn: 'Law is not a static set of rules, but a framework for growth. We translate complex regional regulations into precise, actionable strategies tailored to your business objectives.',
    descAr: 'Ø§Ù„Ù‚Ø§Ù†ÙˆÙ† Ù„ÙŠØ³ Ù…Ø¬Ø±Ø¯ Ù‚ÙˆØ§Ø¹Ø¯ Ø¬Ø§Ù…Ø¯Ø©ØŒ Ø¨Ù„ Ù‡Ùˆ Ø¥Ø·Ø§Ø± Ù„Ù„Ù†Ù…Ùˆ ÙˆØ§Ù„ØªÙ…ÙƒÙŠÙ†. Ù†Ø­Ù† Ù†ØªØ±Ø¬Ù… Ø§Ù„Ø£Ù†Ø¸Ù…Ø© Ø§Ù„Ø¥Ù‚Ù„ÙŠÙ…ÙŠØ© Ø§Ù„Ù…Ø¹Ù‚Ø¯Ø© Ø¥Ù„Ù‰ Ø§Ø³ØªØ±Ø§ØªÙŠØ¬ÙŠØ§Øª Ø¯Ù‚ÙŠÙ‚Ø© ÙˆÙ‚Ø§Ø¨Ù„Ø© Ù„Ù„ØªÙ†ÙÙŠØ° ØªÙ†Ø§Ø³Ø¨ Ø£Ù‡Ø¯Ø§Ù Ø£Ø¹Ù…Ø§Ù„Ùƒ.',
    descZh: 'æ³•å¾‹ä¸æ˜¯ä¸€æˆä¸å˜çš„è§„åˆ™ï¼Œè€Œæ˜¯å¢žé•¿çš„æ¡†æž¶ã€‚æˆ‘ä»¬å°†å¤æ‚çš„åŒºåŸŸæ³•è§„è½¬åŒ–ä¸ºé‡èº«å®šåˆ¶ã€ç²¾å‡†ä¸”å¯æ‰§è¡Œçš„æˆ˜ç•¥ï¼Œä»¥å®žçŽ°æ‚¨çš„å•†ä¸šç›®æ ‡ã€‚'
  },
  {
    step: '04',
    nameEn: 'RESULTS',
    nameAr: 'Ø§Ù„ØªÙ…ÙƒÙŠÙ† Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ',
    nameZh: 'æˆæžœ',
    subEn: 'Proven Corporate Outcomes',
    subAr: 'Ù†ØªØ§Ø¦Ø¬ Ù…Ø¤Ø³Ø³ÙŠØ© Ù…Ø«Ø¨ØªØ©',
    subZh: 'ç»è¯å®žçš„å•†ä¸šæˆæ•ˆ',
    descEn: 'From high-stakes dispute resolution to multi-million dollar cross-border acquisitions, we deliver measurable results that secure your business and empower your future.',
    descAr: 'Ø¨Ø¯Ø¡Ø§Ù‹ Ù…Ù† ØªØ³ÙˆÙŠØ© Ø§Ù„Ù†Ø²Ø§Ø¹Ø§Øª Ø§Ù„ÙƒØ¨Ø±Ù‰ Ø¥Ù„Ù‰ Ø¹Ù…Ù„ÙŠØ§Øª Ø§Ù„Ø§Ø³ØªØ­ÙˆØ§Ø° Ø§Ù„Ø¹Ø§Ø¨Ø±Ø© Ù„Ù„Ø­Ø¯ÙˆØ¯ Ø¨Ù…Ù„ÙŠØ§Ø±Ø§Øª Ø§Ù„Ø¯ÙˆÙ„Ø§Ø±Ø§ØªØŒ Ù†Ø­Ù† Ù†Ø­Ù‚Ù‚ Ù†ØªØ§Ø¦Ø¬ Ù…Ù„Ù…ÙˆØ³Ø© ØªØ¤Ù…Ù† Ø£Ø¹Ù…Ø§Ù„Ùƒ ÙˆØªÙ…Ù‡Ø¯ Ø§Ù„Ø·Ø±ÙŠÙ‚ Ù„Ù†Ù…ÙˆÙƒ Ø§Ù„Ù…Ø³ØªÙ‚Ø¨Ù„ÙŠ.',
    descZh: 'ä»Žé«˜é£Žé™©çš„äº‰è®®è§£å†³åˆ°æ•°ç™¾ä¸‡ç¾Žå…ƒçš„è·¨å¢ƒå¹¶è´­ï¼Œæˆ‘ä»¬æä¾›å¯è¡¡é‡çš„æˆæžœï¼Œä¸ºæ‚¨çš„ä¸šåŠ¡ä¿é©¾æŠ¤èˆªå¹¶èµ‹èƒ½æ‚¨çš„æœªæ¥ã€‚'
  }
];

// --- SKYLINE IMAGE PATHS: Swap these to update the hero background without changing code ---
const SKYLINE_IMAGES = {
  // Primary skyline â€” the hero layer (use user's reference images for best quality)
  primary: 'Refrence/Award-winning_architectural_visualization_of_the_202606132120.jpeg',
  // Secondary skyline for mid-depth parallax layer
  secondary: 'Refrence/Panoramic_view_of_the_Dubai_202606132121.jpeg',
  // Atmospheric glow overlay
  glow: 'references/dubai-skyline/skyline-glow.png',
};

function ThreeArchitectureBg({ active = true }) {
  const mountRef = useRef(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
    if (isMobile) return;

    if (typeof window.THREE === 'undefined') {
      console.warn('Three.js is not loaded.');
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const THREE = window.THREE;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // --- SCENE SETUP ---
    const scene = new THREE.Scene();

    // Orthographic camera for image-plane layering (no perspective distortion on the images)
    const aspect = width / height;
    const frustumHeight = 2;
    const frustumWidth = frustumHeight * aspect;
    const camera = new THREE.OrthographicCamera(
      -frustumWidth / 2, frustumWidth / 2,
      frustumHeight / 2, -frustumHeight / 2,
      0.1, 100
    );
    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);

    // Renderer â€” transparent background so the CSS navy shows through
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Main group for all layers
    const layerGroup = new THREE.Group();
    scene.add(layerGroup);

    // --- TEXTURE LOADER ---
    const textureLoader = new THREE.TextureLoader();
    const loadedTextures = [];

    // Helper: create a textured plane that fills the viewport
    const createImagePlane = (texturePath, z, opacity, scaleMultiplier, yOffset) => {
      return new Promise((resolve) => {
        textureLoader.load(texturePath, (texture) => {
          texture.minFilter = THREE.LinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.colorSpace = THREE.SRGBColorSpace;
          loadedTextures.push(texture);

          const imgAspect = texture.image.width / texture.image.height;
          
          // Scale the plane to cover the viewport completely (object-fit: cover)
          let planeW, planeH;
          if (imgAspect > aspect) {
            // Image is wider â€” scale height to match, width overflows
            planeH = frustumHeight * scaleMultiplier;
            planeW = planeH * imgAspect;
          } else {
            // Image is taller â€” scale width to match, height overflows
            planeW = frustumWidth * scaleMultiplier;
            planeH = planeW / imgAspect;
          }

          const geometry = new THREE.PlaneGeometry(planeW, planeH);
          const material = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity: opacity,
            depthTest: false,
            depthWrite: false,
          });

          const mesh = new THREE.Mesh(geometry, material);
          mesh.position.set(0, yOffset || 0, z);
          mesh.userData.baseY = yOffset || 0;
          mesh.userData.parallaxFactor = z; // deeper layers move less
          layerGroup.add(mesh);
          resolve(mesh);
        }, undefined, () => {
          // Texture load failed â€” resolve silently
          resolve(null);
        });
      });
    };

    // Helper: create a reflected (flipped) plane for water reflection effect
    const createReflectionPlane = (texturePath, z, opacity, yOffset) => {
      return new Promise((resolve) => {
        textureLoader.load(texturePath, (texture) => {
          texture.minFilter = THREE.LinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.colorSpace = THREE.SRGBColorSpace;
          loadedTextures.push(texture);

          const imgAspect = texture.image.width / texture.image.height;
          let planeW, planeH;
          if (imgAspect > aspect) {
            planeH = frustumHeight * 0.55;
            planeW = planeH * imgAspect;
          } else {
            planeW = frustumWidth * 1.15;
            planeH = planeW / imgAspect;
          }

          const geometry = new THREE.PlaneGeometry(planeW, planeH);
          const material = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity: opacity,
            depthTest: false,
            depthWrite: false,
          });

          const mesh = new THREE.Mesh(geometry, material);
          // Flip vertically for reflection
          mesh.scale.y = -1;
          mesh.position.set(0, yOffset, z);
          mesh.userData.baseY = yOffset;
          mesh.userData.isReflection = true;
          layerGroup.add(mesh);
          resolve(mesh);
        }, undefined, () => resolve(null));
      });
    };

    // --- FLOATING GOLD PARTICLES ---
    const particleCount = 60;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = [];

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * frustumWidth * 1.5;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * frustumHeight * 1.5;
      particlePositions[i * 3 + 2] = 3 + Math.random() * 2;
      particleSpeeds.push({
        vx: (Math.random() - 0.5) * 0.0002,
        vy: (Math.random() - 0.5) * 0.00015 + 0.00005,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xD4AF37,
      size: 0.008,
      transparent: true,
      opacity: 0.25,
      sizeAttenuation: true,
      depthTest: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    layerGroup.add(particles);

    // --- LOAD ALL LAYERS ---
    let skylinePlanes = [];

    const initLayers = async () => {
      const results = await Promise.all([
        // Layer 0 â€” Background skyline (deepest, slight scale up for parallax room)
        createImagePlane(SKYLINE_IMAGES.secondary, -2, 0.3, 1.2, 0.05),
        // Layer 1 â€” Primary skyline (main visual, full opacity)
        createImagePlane(SKYLINE_IMAGES.primary, 0, 0.85, 1.15, 0),
        // Layer 2 â€” Atmospheric glow overlay
        createImagePlane(SKYLINE_IMAGES.glow, 2, 0.15, 1.3, -0.15),
        // Layer 3 â€” Water reflection (positioned below)
        createReflectionPlane(SKYLINE_IMAGES.primary, -1, 0.12, -0.85),
      ]);
      skylinePlanes = results.filter(Boolean);
    };

    initLayers();

    // --- ANIMATION LOOP ---
    let animationFrameId;
    let time = 0;

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      const newAspect = w / h;
      const newFW = frustumHeight * newAspect;

      camera.left = -newFW / 2;
      camera.right = newFW / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (activeRef.current) {
        time += 1;

        // Ultra-subtle camera drift (barely perceptible)
        const driftX = Math.sin(time * 0.00004) * 0.012;
        const driftY = Math.cos(time * 0.00006) * 0.006;
        camera.position.x = driftX;
        camera.position.y = driftY;

        // Subtle parallax on each layer based on depth
        skylinePlanes.forEach((plane) => {
          if (!plane) return;
          const factor = plane.userData.parallaxFactor || 0;
          const baseY = plane.userData.baseY || 0;
          // Deeper layers drift less, foreground drifts more
          plane.position.x = driftX * (1 + factor * 0.15);
          plane.position.y = baseY + driftY * (1 + factor * 0.1);

          // Subtle opacity breathing for reflection layer
          if (plane.userData.isReflection) {
            plane.material.opacity = 0.10 + Math.sin(time * 0.0003) * 0.03;
          }
        });

        // Animate floating particles
        const positions = particleGeometry.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
          const s = particleSpeeds[i];
          positions[i * 3] += s.vx;
          positions[i * 3 + 1] += s.vy;

          // Wrap particles that leave view
          if (positions[i * 3 + 1] > frustumHeight) {
            positions[i * 3 + 1] = -frustumHeight;
            positions[i * 3] = (Math.random() - 0.5) * frustumWidth * 1.5;
          }
          if (Math.abs(positions[i * 3]) > frustumWidth) {
            positions[i * 3] = -positions[i * 3] * 0.9;
          }
        }
        particleGeometry.attributes.position.needsUpdate = true;

        // Subtle particle opacity pulse
        particleMaterial.opacity = 0.2 + Math.sin(time * 0.0005) * 0.08;

        renderer.render(scene, camera);
      }
    };

    animate();

    // --- CLEANUP ---
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      // Dispose textures
      loadedTextures.forEach(t => t.dispose());

      // Dispose geometries and materials
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach(m => {
              if (m.map) m.map.dispose();
              m.dispose();
            });
          } else {
            if (object.material.map) object.material.map.dispose();
            object.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (container && renderer.domElement.parentNode) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Mobile: static CSS background fallback
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
  if (isMobile) {
    return (
      <div 
        className="journey-three-bg-canvas"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          backgroundImage: `url('${SKYLINE_IMAGES.primary}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
          backgroundRepeat: 'no-repeat',
          opacity: 0.5,
          filter: 'brightness(0.7)',
        }}
      />
    );
  }

  return (
    <div 
      ref={mountRef} 
      className="journey-three-bg-canvas" 
      style={{ 
        position: 'absolute', 
        inset: 0, 
        zIndex: 0, 
        pointerEvents: 'none',
        opacity: 1
      }} 
    />
  );
}


function AboutScrollJourney({ lang }) {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0); // 0: Intro, 1-4: Pillars

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const containerHeight = rect.height;
      const viewportHeight = window.innerHeight;
      
      const scrolled = -rect.top;
      const maxScroll = containerHeight - viewportHeight;
      
      if (maxScroll <= 0) return;
      
      let progress = scrolled / maxScroll;
      progress = Math.max(0, Math.min(1, progress));
      setScrollProgress(progress);
      
      if (progress < 0.12) {
        setActiveStep(0);
      } else if (progress < 0.35) {
        setActiveStep(1);
      } else if (progress < 0.58) {
        setActiveStep(2);
      } else if (progress < 0.81) {
        setActiveStep(3);
      } else {
        setActiveStep(4);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  let linePercentage = 0;
  if (scrollProgress >= 0.12) {
    linePercentage = (scrollProgress - 0.12) / (0.85 - 0.12);
    linePercentage = Math.max(0, Math.min(1, linePercentage)) * 100;
  }

  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  return (
    <div className="journey-scroll-container" ref={containerRef}>
      
      <div className="journey-sticky-content">
        {/* Intro Screen */}
        <div className={`journey-intro-pane ${activeStep === 0 ? 'active' : ''}`}>
          <ThreeArchitectureBg active={activeStep === 0} />
          
          <div className="relative z-10">
            <h1 className="journey-intro-title">
              {isZh ? 'Lawgical Group ç½—æ°é¡¾é—®' : (isAr ? 'Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„' : 'LAWGICAL GROUP')}
            </h1>
            <p className="journey-intro-subtitle">
              {isZh ? 'äºŒåå¹´å“è¶Šæ³•å¾‹æœåŠ¡' : (isAr ? '20 Ø¹Ø§Ù…Ø§Ù‹ Ù…Ù† Ø§Ù„ØªÙ…ÙŠØ² Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ' : '20 YEARS OF LEGAL EXCELLENCE')}
            </p>
            <div className="journey-scroll-hint">
              <span className="journey-scroll-text">
                {isZh ? 'å‘ä¸‹æ»šåŠ¨ æŽ¢ç´¢æ›´å¤š' : (isAr ? 'Ù…Ø±Ù‘Ø± Ù„Ù„Ø§ÙƒØªØ´Ø§Ù' : 'Scroll To Discover')}
              </span>
              <div className="journey-scroll-line"></div>
            </div>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className={`journey-grid ${activeStep > 0 ? 'active' : ''}`}>
          {/* Timeline Column */}
          <div className="journey-path-col">
            <div className="journey-line-container">
              <div 
                className="journey-line-fill" 
                style={{ '--line-fill': `${linePercentage}%` }}
              ></div>
            </div>
            <div className="journey-nodes-list">
              {JOURNEY_PILLARS.map((p, idx) => {
                const stepNum = idx + 1;
                const isActive = activeStep === stepNum;
                const isCompleted = activeStep > stepNum;
                return (
                  <div key={p.step} className="journey-node-item">
                    <div className={`journey-node-circle ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                      {isCompleted ? 'âœ“' : p.step}
                    </div>
                    <span className="journey-node-label">
                      {isZh ? p.nameZh : (isAr ? p.nameAr : p.nameEn)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Details Column */}
          <div className="journey-content-col">
            {JOURNEY_PILLARS.map((p, idx) => {
              const stepNum = idx + 1;
              const isActive = activeStep === stepNum;
              return (
                <div key={p.step} className={`journey-detail-panel ${isActive ? 'active' : ''}`}>
                  <div className="journey-watermark">{p.step}</div>
                  <span className="journey-pillar-subtitle">
                    {isZh ? p.subZh : (isAr ? p.subAr : p.subEn)}
                  </span>
                  <h2 className="journey-pillar-title">
                    {isZh ? p.nameZh : (isAr ? p.nameAr : p.nameEn)}
                  </h2>
                  <p className="journey-pillar-desc">
                    {isZh ? p.descZh : (isAr ? p.descAr : p.descEn)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPage({ attorneys, onNav, lang }) {
  const values = {
    en: [
      { title: 'Integrity', desc: 'We uphold the highest ethical standards in every client relationship and legal matter we undertake.' },
      { title: 'Excellence', desc: 'We pursue the best possible outcome for our clients, refusing to compromise on quality or thoroughness.' },
      { title: 'Client First', desc: 'Your commercial objectives guide everything we do. We invest time to understand your business before offering advice.' },
    ],
    ar: [
      { title: 'Ø§Ù„Ù†Ø²Ø§Ù‡Ø©', desc: 'Ù†Ø­Ù† Ù†Ù„ØªØ²Ù… Ø¨Ø£Ø¹Ù„Ù‰ Ø§Ù„Ù…Ø¹Ø§ÙŠÙŠØ± Ø§Ù„Ø£Ø®Ù„Ø§Ù‚ÙŠØ© ÙÙŠ ÙƒÙ„ Ø¹Ù„Ø§Ù‚Ø© Ù…Ø¹ Ø§Ù„Ø¹Ù…ÙŠÙ„ ÙˆÙƒÙ„ Ù‚Ø¶ÙŠØ© Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ù†ØªÙˆÙ„Ø§Ù‡Ø§.' },
      { title: 'Ø§Ù„ØªÙ…ÙŠØ²', desc: 'Ù†Ø­Ù† Ù†Ø³Ø¹Ù‰ Ù„ØªØ­Ù‚ÙŠÙ‚ Ø£ÙØ¶Ù„ Ù†ØªÙŠØ¬Ø© Ù…Ù…ÙƒÙ†Ø© Ù„Ø¹Ù…Ù„Ø§Ø¦Ù†Ø§ØŒ ÙˆÙ†Ø±ÙØ¶ Ø§Ù„Ù…Ø³Ø§ÙˆÙ…Ø© Ø¹Ù„Ù‰ Ø§Ù„Ø¬ÙˆØ¯Ø© Ø£Ùˆ Ø§Ù„Ø¯Ù‚Ø©.' },
      { title: 'Ø§Ù„Ø¹Ù…ÙŠÙ„ Ø£ÙˆÙ„Ø§Ù‹', desc: 'Ø£Ù‡Ø¯Ø§ÙÙƒ Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ© ØªÙˆØ¬Ù‡ ÙƒÙ„ Ù…Ø§ Ù†Ù‚ÙˆÙ… Ø¨Ù‡. Ù†Ø­Ù† Ù†Ø³ØªØ«Ù…Ø± Ø§Ù„ÙˆÙ‚Øª Ù„ÙÙ‡Ù… Ø¹Ù…Ù„Ùƒ Ù‚Ø¨Ù„ ØªÙ‚Ø¯ÙŠÙ… Ø§Ù„Ù…Ø´ÙˆØ±Ø©.' },
    ],
    zh: [
      { title: 'è¯šä¿¡æ­£ç›´', desc: 'æˆ‘ä»¬åœ¨æ¯ä¸€æ¬¡å®¢æˆ·åˆä½œå’Œæ‰¿åŠžçš„æ³•å¾‹äº‹åŠ¡ä¸­ï¼Œéƒ½æªå®ˆæœ€é«˜æ ‡å‡†çš„èŒä¸šæ“å®ˆä¸Žä¼¦ç†å‡†åˆ™ã€‚' },
      { title: 'è¿½æ±‚å“è¶Š', desc: 'æˆ‘ä»¬ä¸ºå®¢æˆ·äº‰å–æœ€ç†æƒ³çš„åˆ¤å†³ç»“æžœï¼Œåœ¨ä¸“ä¸šæ°´å‡†ä¸Žè°ƒç ”æ·±åº¦ä¸Šç»ä¸å¦¥åã€‚' },
      { title: 'å®¢æˆ·è‡³ä¸Š', desc: 'æ‚¨çš„å•†ä¸šç›®æ ‡æŒ‡å¼•ç€æˆ‘ä»¬çš„ä¸€åˆ‡è¡ŒåŠ¨ã€‚åœ¨æä¾›æ³•å¾‹å»ºè®®å‰ï¼Œæˆ‘ä»¬ä¼šæ·±ç ”æ‚¨çš„ä¸šåŠ¡æƒ…å†µã€‚' },
    ]
  }[lang] || values.en;
  
  const awards = {
    en: [
      'Legal 500 â€” Recognised Firm, UAE 2025',
      'Chambers & Partners â€” Band 2, Corporate/M&A 2025',
      'IFLR1000 â€” Rising Firm of the Year 2024',
      'UAE Legal Awards â€” Best Boutique Firm 2023',
    ],
    ar: [
      'Legal 500 â€” Ù…ÙƒØªØ¨ Ù…Ø¹ØªØ±Ù Ø¨Ù‡ØŒ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª 2025',
      'Chambers & Partners â€” Ø§Ù„ÙØ¦Ø© Ø§Ù„Ø«Ø§Ù†ÙŠØ©ØŒ Ø§Ù„Ø´Ø±ÙƒØ§Øª ÙˆØ§Ù„Ø¯Ù…Ø¬ ÙˆØ§Ù„Ø§Ø³ØªØ­ÙˆØ§Ø° 2025',
      'IFLR1000 â€” Ø£ÙØ¶Ù„ Ø´Ø±ÙƒØ© ØµØ§Ø¹Ø¯Ø© Ù„Ø¹Ø§Ù… 2024',
      'UAE Legal Awards â€” Ø£ÙØ¶Ù„ Ù…ÙƒØªØ¨ Ø¨ÙˆØªÙŠÙƒ 2023',
    ],
    zh: [
      'Legal 500 â€” é˜¿è”é…‹æŽ¨èå¾‹å¸ˆäº‹åŠ¡æ‰€ 2025',
      'Chambers & Partners â€” å…¬å¸ä¸Žå¹¶è´­é¢†åŸŸç¬¬äºŒç­‰æ¢¯é˜Ÿ 2025',
      'IFLR1000 â€” å¹´åº¦æ–°é”å¾‹å¸ˆäº‹åŠ¡æ‰€ 2024',
      'é˜¿è”é…‹æ³•å¾‹å¤§å¥– â€” æœ€ä½³ç²¾å“äº‹åŠ¡æ‰€ 2023',
    ]
  }[lang] || awards.en;

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <main className="bg-[var(--background)] text-[var(--text-primary)]">
      {/* Scroll Journey Intro */}
      <AboutScrollJourney lang={lang} />

      {/* Dark Header */}
      {(() => {
        const T = {
          en: { eyebrow: 'Who We Are', title: 'About Lawgical Group', desc: 'A premier corporate law firm built on two decades of experience serving businesses across the UAE and GCC.' },
          ar: { eyebrow: 'Ù…Ù† Ù†Ø­Ù†', title: 'Ø­ÙˆÙ„ Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„', desc: 'Ø´Ø±ÙƒØ© Ù…Ø­Ø§Ù…Ø§Ø© Ø±Ø§Ø¦Ø¯Ø© Ù„Ù„Ø´Ø±ÙƒØ§Øª Ù…Ø¨Ù†ÙŠØ© Ø¹Ù„Ù‰ Ø¹Ù‚Ø¯ÙŠÙ† Ù…Ù† Ø§Ù„Ø®Ø¨Ø±Ø© ÙÙŠ Ø®Ø¯Ù…Ø© Ø§Ù„Ø´Ø±ÙƒØ§Øª ÙÙŠ Ø¬Ù…ÙŠØ¹ Ø£Ù†Ø­Ø§Ø¡ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª ÙˆØ§Ù„Ø®Ù„ÙŠØ¬.' },
          zh: { eyebrow: 'å…³äºŽæˆ‘ä»¬', title: 'å…³äºŽ Lawgical Group', desc: 'ä¸€å®¶ä¾æ‰˜äºŒåè½½è¡Œä¸šç§¯æ·€ã€ç«­è¯šæœåŠ¡é˜¿è”é…‹ä¸Žæµ·åˆä¼šåœ°åŒºä¼ä¸šçš„ä¸€æµå…¬å¸æ³•å¾‹äº‹åŠ¡æ‰€ã€‚' }
        }[lang] || { en: {} };
        return (
          <section className="section bg-[var(--surface)] pt-32 pb-24 border-b border-[var(--color-border)] fade-in" id="about-story-start">
            <div className="container">
              <div style={{ maxWidth: 640 }}>
                <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6">{T.title}</h1>
                <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
                <p className="text-[var(--text-secondary)] text-lg leading-relaxed">{T.desc}</p>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Mission + Vision */}
      {(() => {
        const T = {
          en: {
            mEyebrow: 'Our Mission', mTitle: 'Empowering Business Through Law', mP1: 'Our mission is to provide businesses with clear, commercially focused legal advice that enables confident decision-making. We translate complex legal landscapes into actionable strategies.', mP2: 'Founded in Dubai in 2004, Lawgical Group has grown from a boutique advisory practice into one of the UAE\'s most trusted law firms for corporate and commercial matters.',
            vEyebrow: 'Our Vision', vTitle: "The Region's Most Trusted Legal Partner", vP1: 'We aspire to be the first call for any business operating in the UAE and GCC â€” known not just for legal expertise, but for our ability to understand business and deliver results.', vP2: 'We are growing our team and capabilities to serve clients in new jurisdictions, bringing the same standard of excellence to every market we enter.'
          },
          ar: {
            mEyebrow: 'Ø±Ø³Ø§Ù„ØªÙ†Ø§', mTitle: 'ØªÙ…ÙƒÙŠÙ† Ø§Ù„Ø£Ø¹Ù…Ø§Ù„ Ù…Ù† Ø®Ù„Ø§Ù„ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†', mP1: 'Ø±Ø³Ø§Ù„ØªÙ†Ø§ Ù‡ÙŠ ØªØ²ÙˆÙŠØ¯ Ø§Ù„Ø´Ø±ÙƒØ§Øª Ø¨Ù…Ø´ÙˆØ±Ø© Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© ÙˆØ§Ø¶Ø­Ø© ÙˆÙ…Ø±ÙƒØ²Ø© ØªØ¬Ø§Ø±ÙŠÙ‹Ø§ ØªÙ…ÙƒÙ†Ù‡Ø§ Ù…Ù† Ø§ØªØ®Ø§Ø° Ø§Ù„Ù‚Ø±Ø§Ø±Ø§Øª Ø¨Ø«Ù‚Ø©. Ù†Ø­Ù† Ù†ØªØ±Ø¬Ù… Ø§Ù„Ù…Ø´Ø§Ù‡Ø¯ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø§Ù„Ù…Ø¹Ù‚Ø¯Ø© Ø¥Ù„Ù‰ Ø§Ø³ØªØ±Ø§ØªÙŠØ¬ÙŠØ§Øª Ù‚Ø§Ø¨Ù„Ø© Ù„Ù„ØªÙ†ÙÙŠØ°.', mP2: 'ØªØ£Ø³Ø³Øª Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ ÙÙŠ Ø¯Ø¨ÙŠ Ø¹Ø§Ù… 2004ØŒ ÙˆÙ†Ù…Øª Ù…Ù† Ù…Ù…Ø§Ø±Ø³Ø© Ø§Ø³ØªØ´Ø§Ø±ÙŠØ© Ø¨ÙˆØªÙŠÙƒ Ù„ØªØµØ¨Ø­ ÙˆØ§Ø­Ø¯Ø© Ù…Ù† Ø£ÙƒØ«Ø± Ø´Ø±ÙƒØ§Øª Ø§Ù„Ù…Ø­Ø§Ù…Ø§Ø© Ù…ÙˆØ«ÙˆÙ‚ÙŠØ© ÙÙŠ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª Ù„Ù„Ù…Ø³Ø§Ø¦Ù„ Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ©.',
            vEyebrow: 'Ø±Ø¤ÙŠØªÙ†Ø§', vTitle: 'Ø§Ù„Ø´Ø±ÙŠÙƒ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ Ø§Ù„Ø£ÙƒØ«Ø± Ù…ÙˆØ«ÙˆÙ‚ÙŠØ© ÙÙŠ Ø§Ù„Ù…Ù†Ø·Ù‚Ø©', vP1: 'Ù†Ø­Ù† Ù†Ø·Ù…Ø­ Ø¥Ù„Ù‰ Ø£Ù† Ù†ÙƒÙˆÙ† Ø§Ù„Ø®ÙŠØ§Ø± Ø§Ù„Ø£ÙˆÙ„ Ù„Ø£ÙŠ Ø´Ø±ÙƒØ© ØªØ¹Ù…Ù„ ÙÙŠ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª ÙˆÙ…Ù†Ø·Ù‚Ø© Ø§Ù„Ø®Ù„ÙŠØ¬ â€” Ù„ÙŠØ³ ÙÙ‚Ø· Ù„Ù…Ø¹Ø±ÙØªÙ†Ø§ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© ÙˆÙ„ÙƒÙ† Ù„Ù‚Ø¯Ø±ØªÙ†Ø§ Ø¹Ù„Ù‰ ÙÙ‡Ù… Ø§Ù„Ø£Ø¹Ù…Ø§Ù„ ÙˆØªØ­Ù‚ÙŠÙ‚ Ø§Ù„Ù†ØªØ§Ø¦Ø¬.', vP2: 'Ù†Ø­Ù† Ù†Ø¹Ù…Ù„ Ø¹Ù„Ù‰ ØªÙˆØ³ÙŠØ¹ ÙØ±ÙŠÙ‚Ù†Ø§ ÙˆÙ‚Ø¯Ø±Ø§ØªÙ†Ø§ Ù„Ø®Ø¯Ù…Ø© Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡ ÙÙŠ Ù†Ø·Ø§Ù‚Ø§Øª Ù‚Ø¶Ø§Ø¦ÙŠØ© Ø¬Ø¯ÙŠØ¯Ø©ØŒ Ø¬Ø§Ù„Ø¨ÙŠÙ† Ù†ÙØ³ Ù…Ø¹Ø§ÙŠÙŠØ± Ø§Ù„ØªÙ…ÙŠØ² Ø¥Ù„Ù‰ ÙƒÙ„ Ø³ÙˆÙ‚ Ù†Ø¯Ø®Ù„Ù‡.'
          },
          zh: {
            mEyebrow: 'æˆ‘ä»¬çš„ä½¿å‘½', mTitle: 'ä»¥æ³•å¾‹èµ‹èƒ½å•†ä¸šå‘å±•', mP1: 'æˆ‘ä»¬çš„ä½¿å‘½æ˜¯ä¸ºä¼ä¸šæä¾›æ¸…æ™°ã€ä»¥å•†ä¸šå®žæ•ˆä¸ºå¯¼å‘çš„æ³•å¾‹å»ºè®®ï¼ŒåŠ©åŠ›ä¼ä¸šåšå‡ºä»Žå®¹è‡ªä¿¡çš„å•†ä¸šå†³ç­–ã€‚æˆ‘ä»¬å°†ç¹å¤çš„æ³•å¾‹æ¡æ–‡è½¬åŒ–ä¸ºåˆ‡å®žå¯è¡Œçš„æˆ˜ç•¥æ–¹æ¡ˆã€‚', mP2: 'Lawgical Group äºŽ 2004 å¹´åˆ›ç«‹äºŽè¿ªæ‹œï¼ŒçŽ°å·²ä»Žä¸€å®¶ç²¾å“é¡¾é—®æœºæž„æˆé•¿ä¸ºé˜¿è”é…‹åœ¨å…¬å¸ä¸Žå•†ä¸šé¢†åŸŸæœ€å—ä¿¡èµ–çš„æ³•å¾‹äº‹åŠ¡æ‰€ä¹‹ä¸€ã€‚',
            vEyebrow: 'æˆ‘ä»¬çš„æ„¿æ™¯', vTitle: 'æˆä¸ºåœ°åŒºæœ€å€¼å¾—ä¿¡èµ–çš„åˆä½œä¼™ä¼´', vP1: 'æˆ‘ä»¬çš„æ„¿æ™¯æ˜¯æˆä¸ºåœ¨é˜¿è”é…‹ä¸Žæµ·åˆä¼šåœ°åŒºè¿è¥çš„å„ç±»åž‹ä¼ä¸šçš„ç¬¬ä¸€é€‰æ‹© â€”â€” æˆ‘ä»¬ä¸ä»…åœ¨æ³•å¾‹ä¸“ä¸šä¸Šå£°èª‰å“è‘—ï¼Œæ›´å› æ·±è°™å•†ä¸šé€»è¾‘å¹¶èƒ½åˆ›é€ å®žæ•ˆè€Œé—»åã€‚', vP2: 'æˆ‘ä»¬æ­£åœ¨æŒç»­æ‰©å¤§å›¢é˜Ÿä¸ŽæœåŠ¡ç‰ˆå›¾ï¼Œä»¥æœŸåœ¨æ–°çš„å¸æ³•ç®¡è¾–åŒºæœåŠ¡å¹¿å¤§å®¢æˆ·ï¼Œå°†å§‹ç»ˆå¦‚ä¸€çš„ç²¾æ¹›æ°´å‡†å¸¦å…¥æˆ‘ä»¬æ¶‰è¶³çš„æ¯ä¸€ä¸ªå¸‚åœºã€‚'
          }
        }[lang] || {};
        return (
          <section className="section bg-[var(--background)] fade-in">
            <div className="container">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.mEyebrow}</span>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">{T.mTitle}</h2>
                  <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
                  <p className="text-[var(--text-secondary)] leading-relaxed mb-4">{T.mP1}</p>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{T.mP2}</p>
                </div>
                <div>
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.vEyebrow}</span>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">{T.vTitle}</h2>
                  <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
                  <p className="text-[var(--text-secondary)] leading-relaxed mb-4">{T.vP1}</p>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{T.vP2}</p>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Timeline */}
      {(() => {
        const T = {
          en: { eyebrow: 'Our Journey', title: '20 Years of Legal Excellence', desc: 'From a boutique Dubai practice to a trusted adviser for businesses across the UAE and GCC â€” our story is one of steady growth, deep expertise, and enduring client relationships.' },
          ar: { eyebrow: 'Ù…Ø³ÙŠØ±ØªÙ†Ø§', title: '20 Ø¹Ø§Ù…Ø§Ù‹ Ù…Ù† Ø§Ù„ØªÙ…ÙŠØ² Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ', desc: 'Ù…Ù† Ù…ÙƒØªØ¨ Ø¨ÙˆØªÙŠÙƒ ÙÙŠ Ø¯Ø¨ÙŠ Ø¥Ù„Ù‰ Ù…Ø³ØªØ´Ø§Ø± Ù…ÙˆØ«ÙˆÙ‚ Ù„Ù„Ø´Ø±ÙƒØ§Øª ÙÙŠ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª ÙˆØ§Ù„Ø®Ù„ÙŠØ¬ â€” Ù‚ØµØªÙ†Ø§ Ù‡ÙŠ Ù‚ØµØ© Ù†Ù…Ùˆ Ù…Ø³ØªÙ…Ø± ÙˆØ®Ø¨Ø±Ø© Ø¹Ù…ÙŠÙ‚Ø© ÙˆØ¹Ù„Ø§Ù‚Ø§Øª Ø¯Ø§Ø¦Ù…Ø©.' },
          zh: { eyebrow: 'å¥‹æ–—åŽ†ç¨‹', title: 'äºŒåè½½å“è¶Šæ³•å¾‹æœåŠ¡', desc: 'ä»Žè¿ªæ‹œçš„ä¸€å®¶ç²¾å“æ³•åŠ¡æœºæž„ï¼Œå‘å±•ä¸ºé˜¿è”é…‹ä¸Žæµ·åˆä¼šåœ°åŒºå„ä¼ä¸šæ·±å—ä¿¡èµ–çš„æ³•å¾‹é¡¾é—®é¡¾é—® â€”â€” æˆ‘ä»¬çš„å‘å±•å²æ˜¯ä¸€éƒ¨ç¨³æ­¥æˆé•¿ã€æ·±è€•ä¸“ä¸šå¹¶ä¸Žå®¢æˆ·å»ºç«‹æŒä¹…ä¿¡ä»»çš„å¥‹æ–—å²ã€‚' }
        }[lang] || { en: {} };
        return (
          <section className="section bg-[var(--surface)] fade-in" aria-labelledby="timeline-heading">
            <div className="container">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                <div className="lg:sticky lg:top-28">
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4" id="timeline-heading">{T.title}</h2>
                  <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{T.desc}</p>
                </div>
                <div className="lg:col-span-2">
                  <div className="timeline">
                    {MILESTONES.map(m => {
                      const title = lang === 'zh' ? (m.titleZh || m.title) : m.title;
                      const desc = lang === 'zh' ? (m.descZh || m.desc) : m.desc;
                      return (
                        <div key={m.year} className="timeline-item">
                          <div className="timeline-year text-brand-gold font-bold text-xs uppercase tracking-wider mb-2">{m.year}</div>
                          <div className="timeline-title text-xl font-heading font-bold text-[var(--text-primary)] mb-2">{title}</div>
                          <div className="timeline-desc text-[var(--text-secondary)] leading-relaxed text-sm">{desc}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Values */}
      <section className="section bg-[var(--background)] fade-in">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{{ en: 'Our Values', ar: 'Ù‚ÙŠÙ…Ù†Ø§', zh: 'æ ¸å¿ƒä»·å€¼' }[lang] || 'Our Values'}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold">{{ en: 'The Principles That Guide Us', ar: 'Ø§Ù„Ù…Ø¨Ø§Ø¯Ø¦ Ø§Ù„ØªÙŠ ØªÙˆØ¬Ù‡Ù†Ø§', zh: 'æŒ‡å¼•æˆ‘ä»¬å‰è¡Œçš„åŽŸåˆ™' }[lang] || ''}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(v => (
              <div key={v.title} className="card bg-[var(--surface)]/80 border border-[var(--color-border)] p-8 rounded-lg text-center">
                <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center font-heading text-lg font-bold text-brand-gold mx-auto mb-6">
                  {v.title[0]}
                </div>
                <h3 className="text-xl font-heading font-bold text-[var(--text-primary)] mb-3">{v.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Senior Team with Spotlight Interaction */}
      <section className="section bg-[var(--surface)] fade-in">
        <div className="container">
          {(() => {
            const T = {
              en: { eyebrow: 'Leadership', title: 'Our Senior Team', btn: 'View All Attorneys' },
              ar: { eyebrow: 'Ø§Ù„Ù‚ÙŠØ§Ø¯Ø©', title: 'ÙØ±ÙŠÙ‚Ù†Ø§ Ø±ÙÙŠØ¹ Ø§Ù„Ù…Ø³ØªÙˆÙ‰', btn: 'Ø¹Ø±Ø¶ Ø¬Ù…ÙŠØ¹ Ø§Ù„Ù…Ø­Ø§Ù…ÙŠÙ†' },
              zh: { eyebrow: 'ç®¡ç†å›¢é˜Ÿ', title: 'æˆ‘ä»¬çš„èµ„æ·±å›¢é˜Ÿ', btn: 'æŸ¥çœ‹æ‰€æœ‰å‡ºåº­å¾‹å¸ˆ' }
            }[lang] || { en: {} };
            return (
              <div className="flex flex-wrap justify-between items-end mb-12 gap-6">
                <div>
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
                  <h2 className="text-3xl font-heading font-bold text-[var(--text-primary)]">{T.title}</h2>
                </div>
                <button className="btn btn-outline-white border border-[var(--color-border)] hover:bg-[var(--color-accent-muted)] hover:text-brand-gold text-[var(--text-primary)] px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('attorneys')}>
                  {T.btn}
                </button>
              </div>
            );
          })()}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 attorneys-grid-container">
            {attorneys.slice(0, 4).map(a => {
              const name = lang === 'zh' ? (a.nameZh || a.name) : a.name;
              const title = lang === 'zh' ? (a.titleZh || a.title) : a.title;
              const prac = lang === 'zh' ? (a.practiceZh || a.practice) : a.practice;
              const btnTooltip = { en: 'View Bio', ar: 'Ø¹Ø±Ø¶ Ø§Ù„Ø³ÙŠØ±Ø© Ø§Ù„Ø°Ø§ØªÙŠØ©', zh: 'æŸ¥çœ‹ç®€åŽ†' }[lang] || 'View Bio';
              return (
                <div 
                  key={a.id} 
                  className="attorney-card group bg-[var(--background)]/60 border border-[var(--color-border)] rounded-lg overflow-hidden flex flex-col cursor-pointer"
                  onClick={() => onNav('attorneys')}
                  data-cursor-tooltip={btnTooltip}
                >
                  <div className="spotlight-container aspect-[4/5] bg-gradient-to-b from-brand-charcoal to-brand-navy flex items-center justify-center relative">
                    <div className="spotlight-overlay"></div>
                    {a.image ? (
                      <img src={a.image} alt={name} className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500 relative z-0"  style={{ objectPosition: a.focalPoint || 'center top' }} />
                    ) : (
                      <span className="attorney-initials text-[var(--text-secondary)]/20 font-heading text-6xl font-bold">{a.initials}</span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent z-10 opacity-60"></div>
                  </div>
                  <div className="attorney-info p-6 flex-1 flex flex-col justify-end">
                    <div className="attorney-name text-lg font-heading font-bold text-[var(--text-primary)] mb-1">{name}</div>
                    <div className="attorney-title text-[10px] font-body font-bold text-brand-gold uppercase tracking-wider mb-2">{title}</div>
                    <div className="attorney-practice text-xs text-[var(--text-secondary)]">{prac}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section bg-[var(--background)] border-t border-[var(--color-border)] fade-in">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            {(() => {
              const T = {
                en: { eyebrow: 'Recognition', title: 'Awards & Rankings', desc: 'Our commitment to legal excellence has been recognised by leading international legal directories and regional advisory organizations.' },
                ar: { eyebrow: 'Ø§Ù„ØªÙ‚Ø¯ÙŠØ± ÙˆØ§Ù„Ø¬ÙˆØ§Ø¦Ø²', title: 'Ø§Ù„Ø¬ÙˆØ§Ø¦Ø² ÙˆØ§Ù„ØªØµÙ†ÙŠÙØ§Øª', desc: 'ØªÙ… Ø§Ù„Ø§Ø¹ØªØ±Ø§Ù Ø¨Ø§Ù„ØªØ²Ø§Ù…Ù†Ø§ Ø¨Ø§Ù„ØªÙ…ÙŠØ² Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ Ù…Ù† Ù‚Ø¨Ù„ Ø§Ù„Ø£Ø¯Ù„Ø© Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø§Ù„Ø¯ÙˆÙ„ÙŠØ© Ø§Ù„Ø±Ø§Ø¦Ø¯Ø© ÙˆØ§Ù„Ù…Ø¤Ø³Ø³Ø§Øª Ø§Ù„Ø§Ø³ØªØ´Ø§Ø±ÙŠØ© Ø§Ù„Ø¥Ù‚Ù„ÙŠÙ…ÙŠØ©.' },
                zh: { eyebrow: 'ä¸šç•Œè®¤å¯', title: 'è£èª‰å¥–é¡¹ä¸Žè¯„çº§', desc: 'æˆ‘ä»¬åœ¨æ³•å¾‹æœåŠ¡é¢†åŸŸçš„å“è¶Šæ‰¿è¯ºï¼Œèµ¢å¾—äº†å…¨çƒé¢†å…ˆçš„æ³•å¾‹åå½•åŠåŒºåŸŸé¡¾é—®å’¨è¯¢æœºæž„çš„ä¸€è‡´å…¬è®¤ã€‚' }
              }[lang] || { en: {} };
              return (
                <div>
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
                  <h2 className="text-3xl font-heading font-bold text-[var(--text-primary)] mb-4">{T.title}</h2>
                  <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-sm">{T.desc}</p>
                </div>
              );
            })()}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              {awards.map(a => (
                <div key={a} className="p-6 border border-[var(--color-border)] bg-[var(--surface)]/60 rounded-lg text-sm text-[var(--text-secondary)] leading-relaxed flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-brand-gold flex-shrink-0"></div>
                  {a}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function PracticePage({ practiceAreas, lang }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPractice, setSelectedPractice] = useState(null);

  const categories = {
    en: [
      { key: 'all', label: 'All Areas' },
      { key: 'corporate', label: 'Corporate' },
      { key: 'litigation', label: 'Litigation' },
      { key: 'advisory', label: 'Advisory' },
      { key: 'property', label: 'Property & Finance' },
    ],
    ar: [
      { key: 'all', label: 'Ø¬Ù…ÙŠØ¹ Ø§Ù„Ù…Ø¬Ø§Ù„Ø§Øª' },
      { key: 'corporate', label: 'Ø§Ù„Ø´Ø±ÙƒØ§Øª' },
      { key: 'litigation', label: 'Ø§Ù„ØªÙ‚Ø§Ø¶ÙŠ' },
      { key: 'advisory', label: 'Ø§Ù„Ø§Ø³ØªØ´Ø§Ø±Ø§Øª' },
      { key: 'property', label: 'Ø§Ù„Ø¹Ù‚Ø§Ø±Ø§Øª ÙˆØ§Ù„ØªÙ…ÙˆÙŠÙ„' },
    ],
    zh: [
      { key: 'all', label: 'å…¨éƒ¨é¢†åŸŸ' },
      { key: 'corporate', label: 'å…¬å¸æ³•åŠ¡' },
      { key: 'litigation', label: 'è¯‰è®¼äº‰è®®' },
      { key: 'advisory', label: 'é¡¾é—®å’¨è¯¢' },
      { key: 'property', label: 'æˆ¿åœ°äº§ä¸Žé‡‘èž' },
    ]
  }[lang] || categories.en;

  const filtered = activeCategory === 'all' ? practiceAreas : practiceAreas.filter(p => p.category === activeCategory);

  return (
    <main className="bg-[var(--background)] text-[var(--text-primary)]">
      {(() => {
        const T = {
          en: { eyebrow: 'What We Do', title: 'Our Practice Areas', desc: '16 specialised practice areas. One firm. Focused on delivering the legal expertise your business demands.' },
          ar: { eyebrow: 'Ù…Ø§Ø°Ø§ Ù†ÙØ¹Ù„', title: 'Ù…Ø¬Ø§Ù„Ø§Øª Ø§Ù„Ù…Ù…Ø§Ø±Ø³Ø© Ù„Ø¯ÙŠÙ†Ø§', desc: '16 Ù…Ø¬Ø§Ù„ Ù…Ù…Ø§Ø±Ø³Ø© Ù…ØªØ®ØµØµ. Ù…ÙƒØªØ¨ ÙˆØ§Ø­Ø¯. ÙŠØ±ÙƒØ² Ø¹Ù„Ù‰ ØªÙ‚Ø¯ÙŠÙ… Ø§Ù„Ø®Ø¨Ø±Ø© Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø§Ù„ØªÙŠ ÙŠØªØ·Ù„Ø¨Ù‡Ø§ Ø¹Ù…Ù„Ùƒ.' },
          zh: { eyebrow: 'ä¸šåŠ¡ç‰ˆå›¾', title: 'æˆ‘ä»¬çš„ä¸šåŠ¡é¢†åŸŸ', desc: '16 ä¸ªç»†åˆ†ä¸“ä¸šé¢†åŸŸã€‚ä¸€å®¶é¡¾é—®ã€‚ä¸“æ³¨äºŽäº¤ä»˜æ‚¨ä¼ä¸šæ‰€éœ€çš„æ³•å¾‹ä¸“é•¿ã€‚' }
        }[lang] || { en: {} };
        return (
          <section className="section bg-[var(--surface)] pt-32 pb-24 border-b border-[var(--color-border)]">
            <div className="container">
              <div style={{ maxWidth: 640 }}>
                <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6">{T.title}</h1>
                <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
                <p className="text-[var(--text-secondary)] text-lg leading-relaxed">{T.desc}</p>
              </div>
            </div>
          </section>
        );
      })()}

      <section className="section bg-[var(--background)]">
        <div className="container">
          <div className="filter-tabs flex flex-wrap gap-2 mb-12" role="tablist">
            {categories.map(c => (
              <button 
                key={c.key} 
                className={`filter-tab segmented-chip ${activeCategory === c.key ? 'active' : ''}`} 
                onClick={() => setActiveCategory(c.key)} 
                role="tab" 
                aria-selected={activeCategory === c.key}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map(p => {
              const preview = (PRACTICE_PREVIEWS && PRACTICE_PREVIEWS[p.abbr]) || {};
              const activeLang = lang === 'zh' ? 'zh' : (lang === 'ar' ? 'ar' : 'en');
              const name = (preview.name && preview.name[activeLang]) || p.name;
              const summary = (preview.desc && preview.desc[activeLang]) || p.summary;
              const learnMoreBtn = { en: 'Learn More â†’', ar: 'Ø¹Ø±Ø¶ Ø§Ù„ØªÙØ§ØµÙŠÙ„ â†', zh: 'äº†è§£æ›´å¤š â†’' }[lang] || 'Learn More â†’';
              return (
                <div 
                  key={p.id}
                  onClick={() => setSelectedPractice(p)}
                  className="image-reveal-card h-72 p-8 flex flex-col justify-end group cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={name}
                  onKeyDown={e => e.key === 'Enter' && setSelectedPractice(p)}
                >
                  <img src={PRACTICE_IMAGES[p.id]} alt={name} className="image-reveal-bg" />
                  <div className="card-content">
                    <span className="text-brand-gold font-heading text-4xl font-extrabold opacity-40 block mb-2">{p.id < 10 ? `0${p.id}` : p.id}</span>
                    <h3 className="text-lg font-heading font-bold text-[var(--text-primary)] mb-2 group-hover:text-brand-gold transition-colors">{name}</h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4 line-clamp-2">{summary}</p>
                    <span className="inline-block text-xs font-body font-bold text-brand-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                      {learnMoreBtn}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Practice Details Modal (Premium Interactive Bio/Desc) */}
      {selectedPractice && (
        <div 
          className="modal-overlay" 
          role="dialog" 
          aria-modal="true" 
          aria-label={selectedPractice.name} 
          onClick={e => { if (e.target === e.currentTarget) setSelectedPractice(null); }}
        >
          {(() => {
            const preview = (PRACTICE_PREVIEWS && PRACTICE_PREVIEWS[selectedPractice.abbr]) || {};
            const activeLang = lang === 'zh' ? 'zh' : (lang === 'ar' ? 'ar' : 'en');
            const name = (preview.name && preview.name[activeLang]) || selectedPractice.name;
            const desc = (preview.desc && preview.desc[activeLang]) || selectedPractice.description;
            const catLabel = {
              corporate: { en: 'Corporate', ar: 'Ø§Ù„Ø´Ø±ÙƒØ§Øª', zh: 'å…¬å¸æ³•åŠ¡' },
              litigation: { en: 'Litigation', ar: 'Ø§Ù„ØªÙ‚Ø§Ø¶ÙŠ', zh: 'è¯‰è®¼äº‰è®®' },
              advisory: { en: 'Advisory', ar: 'Ø§Ù„Ø§Ø³ØªØ´Ø§Ø±Ø§Øª', zh: 'é¡¾é—®å’¨è¯¢' },
              property: { en: 'Property & Finance', ar: 'Ø§Ù„Ø¹Ù‚Ø§Ø±Ø§Øª ÙˆØ§Ù„ØªÙ…ÙˆÙŠÙ„', zh: 'æˆ¿åœ°äº§ä¸Žé‡‘èž' }
            }[selectedPractice.category]?.[activeLang] || selectedPractice.category;
            const closeBtnText = { en: 'Close Details', ar: 'Ø¥ØºÙ„Ø§Ù‚ Ø§Ù„ØªÙØ§ØµÙŠÙ„', zh: 'å…³é—­è¯¦æƒ…' }[lang] || 'Close Details';
            return (
              <div className="modal-box glass-card border border-brand-gold/20 max-w-2xl bg-[var(--background)] text-[var(--text-primary)]">
                <div className="modal-close p-6 pb-0 flex justify-end bg-transparent sticky top-0 z-10">
                  <button className="modal-close-btn" onClick={() => setSelectedPractice(null)} aria-label="Close modal">âœ•</button>
                </div>
                <div className="p-8 pt-2">
                  <span className="text-brand-gold font-heading text-5xl font-extrabold opacity-40 block mb-4">
                    {selectedPractice.id < 10 ? `0${selectedPractice.id}` : selectedPractice.id}
                  </span>
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{catLabel}</span>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">{name}</h2>
                  <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
                  <p className="text-[var(--text-secondary)] text-base leading-relaxed mb-8">{desc}</p>
                  <div className="flex gap-4">
                    <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => setSelectedPractice(null)}>
                      {closeBtnText}
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </main>
  );
}





