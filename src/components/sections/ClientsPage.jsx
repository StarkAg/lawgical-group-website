import React, { useState, useEffect, useRef } from 'react';
// Careers + Contact pages (with segmented chips and expanding panels)
// Exports: CareersPage, ContactPage, ClientsPage, CSRPage, LLAPage

const CLIENT_STORIES_VIDEOS = [
  {
    id: 'c1',
    title: 'B2B Debt Recovery Operations',
    titleZh: 'B2B å€ºåŠ¡å‚¬æ”¶ä¸Žå›žç¬¼ä¸šåŠ¡',
    filename: 'Collection_Video-1.mp4',
    path: '/videos/testimonials/collection-video.mp4',
    client: 'Nikhat Badami',
    role: 'Finance Director',
    roleZh: 'è´¢åŠ¡æ€»ç›‘',
    summary: 'A detailed overview of B2B collections, legal pre-litigation recovery, and attachment proceedings in Dubai Civil Courts.',
    summaryAr: 'Ù†Ø¸Ø±Ø© Ø´Ø§Ù…Ù„Ø© Ø­ÙˆÙ„ ØªØ­ØµÙŠÙ„ Ø§Ù„Ø¯ÙŠÙˆÙ† Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ©ØŒ ÙˆØ§Ù„Ø¥Ø¬Ø±Ø§Ø¡Ø§Øª Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø§Ù„Ø³Ø§Ø¨Ù‚Ø© Ù„Ù„ØªÙ‚Ø§Ø¶ÙŠØŒ ÙˆØ£ÙˆØ§Ù…Ø± Ø§Ù„Ø­Ø¬Ø² ÙÙŠ Ù…Ø­Ø§ÙƒÙ… Ø¯Ø¨ÙŠ Ø§Ù„Ù…Ø¯Ù†ÙŠØ©.',
    summaryZh: 'è¯¦ç»†ä»‹ç» B2B è´¦æ¬¾å‚¬æ”¶ã€æ³•å¾‹è¯‰å‰æ¸…æ”¶ä»¥åŠè¿ªæ‹œæ°‘äº‹æ³•é™¢çš„æ‰§è¡Œæ‰£æŠ¼ç¨‹åºã€‚',
    duration: '0:45'
  },
  {
    id: 'c2',
    title: 'Commercial Advisory & Structuring',
    titleZh: 'å•†ä¸šå’¨è¯¢ä¸Žå…¬å¸æž¶æž„é‡ç»„',
    filename: 'Jalpa_Testimonial.mp4',
    path: '/videos/testimonials/jalpa.mp4',
    client: 'N H',
    role: 'Corporate Client',
    roleZh: 'ä¼ä¸šå®¢æˆ·',
    summary: 'Advising on complex regulatory frameworks, corporate restructurings, and shareholder alliances in the UAE mainland and freezones.',
    summaryAr: 'ØªÙ‚Ø¯ÙŠÙ… Ø§Ù„Ø§Ø³ØªØ´Ø§Ø±Ø§Øª Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø­ÙˆÙ„ Ø§Ù„Ø£Ø·Ø± Ø§Ù„ØªÙ†Ø¸ÙŠÙ…ÙŠØ© Ø§Ù„Ù…Ø¹Ù‚Ø¯Ø©ØŒ ÙˆØ¥Ø¹Ø§Ø¯Ø© Ù‡ÙŠÙƒÙ„Ø© Ø§Ù„Ø´Ø±ÙƒØ§ØªØŒ ÙˆØªØ­Ø§Ù„ÙØ§Øª Ø§Ù„Ù…Ø³Ø§Ù‡Ù…ÙŠÙ† ÙÙŠ Ø¯Ø¨ÙŠ ÙˆØ§Ù„Ù…Ù†Ø§Ø·Ù‚ Ø§Ù„Ø­Ø±Ø©.',
    summaryZh: 'å°±é˜¿è”é…‹æœ¬åœŸå’Œå…ç¨ŽåŒºå†…å¤æ‚çš„ç›‘ç®¡æ¡†æž¶ã€å…¬å¸é‡ç»„åŠè‚¡ä¸œè”ç›Ÿæä¾›æ³•å¾‹å’¨è¯¢ã€‚',
    duration: '0:52'
  },
  {
    id: 'c3',
    title: 'DIAC Arbitration Proceedings',
    titleZh: 'DIAC ä»²è£ä»£ç†ç¨‹åº',
    filename: 'Mostafa_Testimonial.mp4',
    path: '/videos/testimonials/mostafa.mp4',
    client: 'Menka Pokhriyal',
    role: 'Business Owner',
    roleZh: 'ä¼ä¸šä¸»',
    summary: 'Representing commercial enterprise interests in high-stakes arbitration hearings under DIAC and ICC rules.',
    summaryAr: 'ØªÙ…Ø«ÙŠÙ„ Ù…ØµØ§Ù„Ø­ Ø§Ù„Ø´Ø±ÙƒØ§Øª Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ© ÙÙŠ Ø¬Ù„Ø³Ø§Øª Ø§Ù„ØªØ­ÙƒÙŠÙ… Ø§Ù„ÙƒØ¨Ø±Ù‰ Ø¨Ù…ÙˆØ¬Ø¨ Ù‚ÙˆØ§Ø¹Ø¯ Ù…Ø±ÙƒØ² Ø¯Ø¨ÙŠ Ù„Ù„ØªØ­ÙƒÙŠÙ… Ø§Ù„Ø¯ÙˆÙ„ÙŠ ÙˆØºØ±ÙØ© Ø§Ù„ØªØ¬Ø§Ø±Ø© Ø§Ù„Ø¯ÙˆÙ„ÙŠØ©.',
    summaryZh: 'ä»£è¡¨å•†ä¸šä¼ä¸šåˆ©ç›Šå‚ä¸Žç¬¦åˆ DIAC åŠ ICC è§„åˆ™çš„é«˜é¢ä»²è£å¬è¯ä¼šã€‚',
    duration: '1:14'
  },
  {
    id: 'c4',
    title: 'Real Estate & Rental Portfolio Litigation',
    titleZh: 'æˆ¿åœ°äº§ä¸Žç§Ÿèµä¸šåŠ¡ç»„åˆè¯‰è®¼',
    filename: 'Shadhad_testimonial.mp4',
    path: '/videos/testimonials/shadhad.mp4',
    client: 'Neela Menon',
    role: 'Property Management Partner',
    roleZh: 'èµ„äº§ç®¡ç†åˆä¼™äºº',
    summary: 'Securing landlord and developer property interests through litigation, rental dispute settlements, and DIFC courts.',
    summaryAr: 'ØªØ£Ù…ÙŠÙ† Ø§Ù„Ù…ØµØ§Ù„Ø­ Ø§Ù„Ø¹Ù‚Ø§Ø±ÙŠØ© Ù„Ù„Ù…Ù„Ø§Ùƒ ÙˆØ§Ù„Ù…Ø·ÙˆØ±ÙŠÙ† Ù…Ù† Ø®Ù„Ø§Ù„ Ø§Ù„ØªÙ‚Ø§Ø¶ÙŠØŒ ÙˆØªØ³ÙˆÙŠØ© Ø§Ù„Ù…Ù†Ø§Ø²Ø¹Ø§Øª Ø§Ù„Ø¥ÙŠØ¬Ø§Ø±ÙŠØ©ØŒ ÙˆÙ…Ø­Ø§ÙƒÙ… Ù…Ø±ÙƒØ² Ø¯Ø¨ÙŠ Ø§Ù„Ù…Ø§Ù„ÙŠ Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠ.',
    summaryZh: 'é€šè¿‡è¯‰è®¼ã€ç§Ÿèµäº‰è®®è°ƒè§£åŠ DIFC æ³•é™¢ç¨‹åºç»´æŠ¤ä¸šä¸»ä¸Žå¼€å‘å•†çš„èµ„äº§æƒç›Šã€‚',
    duration: '1:02'
  },
  {
    id: 'c5',
    title: 'Private Client Legal Counsel',
    titleZh: 'ç§äººå®¢æˆ·æ³•å¾‹é¡¾é—®æœåŠ¡',
    filename: 'Srinivas_Singh.mp4',
    path: '/videos/testimonials/srinivas-singh.mp4',
    client: 'Movina Singh',
    role: 'Private Client',
    roleZh: 'ç§äººå®¢æˆ·',
    summary: 'Providing sensitive, personalized legal counsel and navigating medical negligence and clinical compensation claims.',
    summaryAr: 'ØªÙ‚Ø¯ÙŠÙ… Ø§Ù„Ù…Ø´ÙˆØ±Ø© Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø§Ù„Ø´Ø®ØµÙŠØ© Ø§Ù„Ø­Ø³Ø§Ø³Ø© ÙˆÙ…ØªØ§Ø¨Ø¹Ø© Ù…Ø·Ø§Ù„Ø¨Ø§Øª Ø§Ù„ØªØ¹ÙˆÙŠØ¶ Ø§Ù„Ø·Ø¨ÙŠ ÙˆØ§Ù„Ù†Ø²Ø§Ø¹Ø§Øª Ø§Ù„Ù…Ø¯Ù†ÙŠØ© Ù„Ù„Ø£ÙØ±Ø§Ø¯.',
    summaryZh: 'æä¾›å¦¥è´´ä¸”ä¸ªæ€§åŒ–çš„æ³•å¾‹å’¨è¯¢ï¼Œåº”å¯¹åŒ»ç–—ç–å¤±æŒ‡æŽ§åŠä¸´åºŠèµ”å¿è¯·æ±‚ã€‚',
    duration: '1:28'
  }
];

const CSR_VIDEOS = [
  {
    id: 'csr1',
    title: 'World Gratitude Day Event',
    titleZh: 'ä¸–ç•Œæ„Ÿæ©æ—¥ç››å…¸',
    filename: 'World Gratitude Day.mov',
    path: '/videos/csr/world-gratitude-day.mov',
    category: 'philanthropy',
    summary: 'Mobilizing employee volunteer teams to support local community centers and UAE family care foundations.',
    summaryAr: 'ØªØ¹Ø¨Ø¦Ø© ÙØ±Ù‚ Ø§Ù„ØªØ·ÙˆØ¹ Ù…Ù† Ù…ÙˆØ¸ÙÙŠÙ†Ø§ Ù„Ø¯Ø¹Ù… Ù…Ø±Ø§ÙƒØ² Ø§Ù„Ù…Ø¬ØªÙ…Ø¹ Ø§Ù„Ù…Ø­Ù„ÙŠ ÙˆÙ…Ø¤Ø³Ø³Ø§Øª Ø±Ø¹Ø§ÙŠØ© Ø§Ù„Ø£Ø³Ø±Ø© ÙÙŠ Ø¯ÙˆÙ„Ø© Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª.',
    summaryZh: 'ç»„ç»‡å‘˜å·¥å¿—æ„¿è€…å›¢é˜Ÿæ”¯æŒæœ¬åœ°ç¤¾åŒºä¸­å¿ƒå’Œé˜¿è”é…‹å®¶åº­å…³æ€€åŸºé‡‘ä¼šã€‚'
  },
  {
    id: 'csr2',
    title: 'Breast Cancer Awareness Drive',
    titleZh: 'ä¹³è…ºç™Œé˜²æ²»å…¬ç›Šè®²åº§',
    filename: 'Breast-Cancer-Awareness.mov',
    path: '/videos/csr/breast-cancer-awareness.mov',
    category: 'philanthropy',
    summary: 'Sponsoring medical check-ups, awareness workshops, and community support networks across Dubai.',
    summaryAr: 'Ø±Ø¹Ø§ÙŠØ© Ø§Ù„ÙØ­ÙˆØµØ§Øª Ø§Ù„Ø·Ø¨ÙŠØ©ØŒ ÙˆÙˆØ±Ø´ Ø¹Ù…Ù„ Ø§Ù„ØªÙˆØ¹ÙŠØ©ØŒ ÙˆØ´Ø¨ÙƒØ§Øª Ø§Ù„Ø¯Ø¹Ù… Ø§Ù„Ù…Ø¬ØªÙ…Ø¹ÙŠ Ù„Ù„Ù…Ø±Ø£Ø© ÙÙŠ Ù…Ø®ØªÙ„Ù Ø£Ù†Ø­Ø§Ø¡ Ø¯Ø¨ÙŠ.',
    summaryZh: 'åœ¨è¿ªæ‹œèµžåŠ©ä½“æ£€ã€é˜²ç™Œç§‘æ™®è®²åº§åŠç¤¾åŒºæ”¯æŒç½‘ç»œã€‚'
  },
  {
    id: 'csr3',
    title: 'Workplace Well-being & Stress Awareness',
    titleZh: 'èŒåœºèº«å¿ƒå¥åº·ä¸Žå¿ƒç†å‡åŽ‹',
    filename: 'International Stress Awareness Day-UK-Horizontal.mp4',
    path: '/videos/csr/stress-awareness.mp4',
    category: 'sustainability',
    summary: 'Implementing eco-friendly workflows and stress management seminars to foster clean workplace conditions.',
    summaryAr: 'ØªØ·Ø¨ÙŠÙ‚ Ø¨ÙŠØ¦Ø§Øª Ø¹Ù…Ù„ Ø®Ø§Ù„ÙŠØ© Ù…Ù† Ø§Ù„Ù…Ø¹Ø§Ù…Ù„Ø§Øª Ø§Ù„ÙˆØ±Ù‚ÙŠØ© ÙˆÙ†Ø¯ÙˆØ§Øª Ø§Ù„ØªØ«Ù‚ÙŠÙ Ø§Ù„Ù†ÙØ³ÙŠ Ù„Ù„Ù…ÙˆØ¸ÙÙŠÙ† Ù„ØªØ¹Ø²ÙŠØ² Ø§Ù„ØªÙ†Ù…ÙŠØ© Ø§Ù„Ù…Ø³ØªØ¯Ø§Ù…Ø©.',
    summaryZh: 'æŽ¨å¹¿ç»¿è‰²çŽ¯ä¿å·¥ä½œæµå¹¶ä¸¾åŠžå‡åŽ‹ç®¡ç†è®²åº§ï¼Œè¥é€ å¥åº·æ´å‡€çš„å·¥ä½œçŽ¯å¢ƒã€‚'
  },
  {
    id: 'csr4',
    title: 'International Day of Education Support',
    titleZh: 'å›½é™…æ•™è‚²æ—¥æ”¯æŒè®¡åˆ’',
    filename: 'Website-International-Day-of-Education.mp4',
    path: '/videos/csr/education-day.mp4',
    category: 'empowerment',
    summary: 'Funding academic legal scholarships and providing free legal literacy books for local Emirati schools.',
    summaryAr: 'ØªÙ…ÙˆÙŠÙ„ Ø§Ù„Ù…Ù†Ø­ Ø§Ù„Ø¯Ø±Ø§Ø³ÙŠØ© Ø§Ù„Ø£ÙƒØ§Ø¯ÙŠÙ…ÙŠØ© Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© ÙˆØªÙˆÙÙŠØ± ÙƒØªØ¨ Ø§Ù„ØªØ«Ù‚ÙŠÙ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ Ø§Ù„Ù…Ø¬Ø§Ù†ÙŠØ© Ù„Ø·Ù„Ø§Ø¨ Ø§Ù„Ù…Ø¯Ø§Ø±Ø³ Ø§Ù„Ù…Ø­Ù„ÙŠØ©.',
    summaryZh: 'èµ„åŠ©æ³•å­¦å­¦æœ¯å¥–å­¦é‡‘ï¼Œå¹¶å‘é˜¿è”é…‹æœ¬åœ°å­¦æ ¡èµ é€å…è´¹æ³•å¾‹çŸ¥è¯†ä¸›ä¹¦ã€‚'
  },
  {
    id: 'csr5',
    title: 'UN Social Goals Alliance',
    titleZh: 'è”åˆå›½ç¤¾ä¼šç›®æ ‡è”ç›Ÿå€¡è®®',
    filename: 'UN-Post-1.mov',
    path: '/videos/csr/un-post.mov',
    category: 'empowerment',
    summary: 'Aligning corporate policies with UN sustainability benchmarks and offering pro-bono counsel for small business owners.',
    summaryAr: 'Ù…ÙˆØ§Ø¡Ù…Ø© Ø§Ù„Ø³ÙŠØ§Ø³Ø§Øª Ø§Ù„Ù…Ø¤Ø³Ø³ÙŠØ© Ù…Ø¹ Ù…Ø¹Ø§ÙŠÙŠØ± Ø§Ù„Ø§Ø³ØªØ¯Ø§Ù…Ø© Ù„Ù„Ø£Ù…Ù… Ø§Ù„Ù…ØªØ­Ø¯Ø© ÙˆØªÙ‚Ø¯ÙŠÙ… Ø§Ø³ØªØ´Ø§Ø±Ø§Øª Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ù…Ø¬Ø§Ù†ÙŠØ© Ù„Ø£ØµØ­Ø§Ø¨ Ø§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹ Ø§Ù„ØµØºÙŠØ±Ø©.',
    summaryZh: 'ä½¿å…¬å¸æ”¿ç­–ä¸Žè”åˆå›½å¯æŒç»­å‘å±•æŒ‡æ ‡ä¿æŒä¸€è‡´ï¼Œå¹¶ä¸ºå°å¾®ä¼ä¸šä¸»æä¾›å…¬ç›Šæ³•å¾‹å’¨è¯¢ã€‚'
  }
];

const LOGO_ROW1 = [
  { id: 'first-flight', name: 'First Flight', path: 'uploads/client%20logos/all_25_client_logos/first-flight.png' },
  { id: 'sika', name: 'SIKA', path: 'uploads/client%20logos/all_25_client_logos/sika.png' },
  { id: 'fleurs', name: 'Fleurs', path: 'uploads/client%20logos/all_25_client_logos/fleurs.png' },
  { id: 'aims', name: 'AIMS', path: 'uploads/client%20logos/all_25_client_logos/aims.png' },
  { id: 'union-coop', name: 'Union Coop', path: 'uploads/client%20logos/all_25_client_logos/union-coop.png' },
  { id: 'saveto', name: 'Saveto', path: 'uploads/client%20logos/all_25_client_logos/saveto.png' },
  { id: 'danube', name: 'Danube', path: 'uploads/client%20logos/all_25_client_logos/danube.png' },
  { id: 'sibca', name: 'SIBCA', path: 'uploads/client%20logos/all_25_client_logos/sibca.png' },
  { id: 'britannia', name: 'Britannia', path: 'uploads/client%20logos/all_25_client_logos/britannia.png' }
];

const LOGO_ROW2 = [
  { id: 'transwill', name: 'Transwill', path: 'uploads/client%20logos/all_25_client_logos/transwill.png' },
  { id: 'aipl-tapes', name: 'AIPL Tapes Industry', path: 'uploads/client%20logos/all_25_client_logos/aipl.png' },
  { id: 'konecranes', name: 'Konecranes', path: 'uploads/client%20logos/all_25_client_logos/konecranes.png' },
  { id: 'pidilite', name: 'Pidilite', path: 'uploads/client%20logos/all_25_client_logos/pidilite.png' },
  { id: 'nova', name: 'Nova Systems Engineering', path: 'uploads/client%20logos/all_25_client_logos/nova.png' },
  { id: 'al-seeb', name: 'Al Seeb Real Estate', path: 'uploads/client%20logos/all_25_client_logos/al-seeb.png' },
  { id: 'c1-water', name: 'C1 Water Systems', path: 'uploads/client%20logos/all_25_client_logos/c1-water.png' },
  { id: 'ecs', name: 'ECS Global Wire & Cable', path: 'uploads/client%20logos/all_25_client_logos/ecs.png' }
];

const LOGO_ROW3 = [
  { id: 'chestertons', name: 'Chestertons', path: 'uploads/client%20logos/all_25_client_logos/chestertons.png' },
  { id: 'christies', name: 'Christieâ€™s International Real Estate', path: 'uploads/client%20logos/all_25_client_logos/christies.png' },
  { id: 'link-middle-east', name: 'Link Middle East', path: 'uploads/client%20logos/all_25_client_logos/link-middle-east.png' },
  { id: 'seg', name: 'SEG (Safety Electrical)', path: 'uploads/client%20logos/all_25_client_logos/seg.png' },
  { id: 'falcon-group', name: 'Falcon Group', path: 'uploads/client%20logos/all_25_client_logos/falcon-group.png' },
  { id: 'johnson-arabia', name: 'Johnson Arabia', path: 'uploads/client%20logos/all_25_client_logos/johnson-arabia.png' },
  { id: 'culligan', name: 'Culligan Water', path: 'uploads/client%20logos/all_25_client_logos/culligan.png' },
  { id: 'beehive', name: 'Beehive', path: 'uploads/client%20logos/all_25_client_logos/beehive.png' }
];

const CLIENT_UNIVERSE = [
  { id: 'first-flight', name: 'First Flight', catEn: 'Logistics', catAr: 'Ø§Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ù„ÙˆØ¬Ø³ØªÙŠØ©', path: 'uploads/client%20logos/all_25_client_logos/first-flight.png' },
  { id: 'sika', name: 'SIKA', catEn: 'Construction Materials', catAr: 'Ù…ÙˆØ§Ø¯ Ø§Ù„Ø¨Ù†Ø§Ø¡', path: 'uploads/client%20logos/all_25_client_logos/sika.png' },
  { id: 'fleurs', name: 'Fleurs', catEn: 'Consumer Goods', catAr: 'Ø§Ù„Ø³Ù„Ø¹ Ø§Ù„Ø§Ø³ØªÙ‡Ù„Ø§ÙƒÙŠØ©', path: 'uploads/client%20logos/all_25_client_logos/fleurs.png' },
  { id: 'aims', name: 'AIMS', catEn: 'Education Services', catAr: 'Ø§Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„ØªØ¹Ù„ÙŠÙ…ÙŠØ©', path: 'uploads/client%20logos/all_25_client_logos/aims.png' },
  { id: 'union-coop', name: 'Union Coop', catEn: 'Retail & Consumer', catAr: 'Ø§Ù„ØªØ¬Ø²Ø¦Ø© ÙˆØ§Ù„Ø§Ø³ØªÙ‡Ù„Ø§Ùƒ', path: 'uploads/client%20logos/all_25_client_logos/union-coop.png' },
  { id: 'saveto', name: 'Saveto', catEn: 'Construction & Materials', catAr: 'Ø§Ù„Ø¨Ù†Ø§Ø¡ ÙˆØ§Ù„Ù…ÙˆØ§Ø¯', path: 'uploads/client%20logos/all_25_client_logos/saveto.png' },
  { id: 'danube', name: 'Danube', catEn: 'Logistics & Trade', catAr: 'Ø§Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ù„ÙˆØ¬Ø³ØªÙŠØ© ÙˆØ§Ù„ØªØ¬Ø§Ø±Ø©', path: 'uploads/client%20logos/all_25_client_logos/danube.png' },
  { id: 'sibca', name: 'SIBCA', catEn: 'Construction & Systems', catAr: 'Ø§Ù„Ø¨Ù†Ø§Ø¡ ÙˆØ§Ù„Ø£Ù†Ø¸Ù…Ø©', path: 'uploads/client%20logos/all_25_client_logos/sibca.png' },
  { id: 'britannia', name: 'Britannia', catEn: 'FMCG Foods', catAr: 'Ø§Ù„Ø£ØºØ°ÙŠØ© Ø§Ù„Ø§Ø³ØªÙ‡Ù„Ø§ÙƒÙŠØ©', path: 'uploads/client%20logos/all_25_client_logos/britannia.png' },
  { id: 'transwill', name: 'Transwill', catEn: 'Logistics & Supply', catAr: 'Ø§Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ù„ÙˆØ¬Ø³ØªÙŠØ© ÙˆØ§Ù„Ø¥Ù…Ø¯Ø§Ø¯', path: 'uploads/client%20logos/all_25_client_logos/transwill.png' },
  { id: 'aipl-tapes', name: 'AIPL Tapes Industry', catEn: 'Manufacturing', catAr: 'Ø§Ù„ØªØµÙ†ÙŠØ¹ ÙˆØ§Ù„Ø¥Ù†ØªØ§Ø¬', path: 'uploads/client%20logos/all_25_client_logos/aipl.png' },
  { id: 'konecranes', name: 'Konecranes', catEn: 'Industrial Cranes', catAr: 'Ø§Ù„Ø±Ø§ÙØ¹Ø§Øª Ø§Ù„ØµÙ†Ø§Ø¹ÙŠØ©', path: 'uploads/client%20logos/all_25_client_logos/konecranes.png' },
  { id: 'pidilite', name: 'Pidilite', catEn: 'Manufacturing & Adhesives', catAr: 'Ø§Ù„ØªØµÙ†ÙŠØ¹ ÙˆØ§Ù„Ù…ÙˆØ§Ø¯ Ø§Ù„Ù„Ø§ØµÙ‚Ø©', path: 'uploads/client%20logos/all_25_client_logos/pidilite.png' },
  { id: 'nova', name: 'Nova Systems Engineering', catEn: 'Engineering Services', catAr: 'Ø§Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ù‡Ù†Ø¯Ø³ÙŠØ©', path: 'uploads/client%20logos/all_25_client_logos/nova.png' },
  { id: 'al-seeb', name: 'Al Seeb Real Estate', catEn: 'Real Estate Development', catAr: 'Ø§Ù„ØªØ·ÙˆÙŠØ± Ø§Ù„Ø¹Ù‚Ø§Ø±ÙŠ', path: 'uploads/client%20logos/all_25_client_logos/al-seeb.png' },
  { id: 'c1-water', name: 'C1 Water Systems', catEn: 'Utilities & Water', catAr: 'Ø§Ù„Ù…ÙŠØ§Ù‡ ÙˆØ§Ù„Ù…Ø±Ø§ÙÙ‚', path: 'uploads/client%20logos/all_25_client_logos/c1-water.png' },
  { id: 'ecs', name: 'ECS Global Wire & Cable', catEn: 'Industrial Manufacturing', catAr: 'Ø§Ù„ØªØµÙ†ÙŠØ¹ Ø§Ù„ØµÙ†Ø§Ø¹ÙŠ', path: 'uploads/client%20logos/all_25_client_logos/ecs.png' },
  { id: 'chestertons', name: 'Chestertons', catEn: 'Real Estate Agency', catAr: 'Ø§Ù„Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ø¹Ù‚Ø§Ø±ÙŠØ©', path: 'uploads/client%20logos/all_25_client_logos/chestertons.png' },
  { id: 'christies', name: 'Christieâ€™s International Real Estate', catEn: 'Luxury Brokerage', catAr: 'Ø§Ù„Ø¹Ù‚Ø§Ø±Ø§Øª Ø§Ù„ÙØ§Ø®Ø±Ø©', path: 'uploads/client%20logos/all_25_client_logos/christies.png' },
  { id: 'link-middle-east', name: 'Link Middle East', catEn: 'Manufacturing & Steel', catAr: 'ØªØµÙ†ÙŠØ¹ Ø§Ù„Ø­Ø¯ÙŠØ¯ ÙˆØ§Ù„ØµÙ„Ø¨', path: 'uploads/client%20logos/all_25_client_logos/link-middle-east.png' },
  { id: 'seg', name: 'SEG (Safety Electrical)', catEn: 'Engineering & Electrical', catAr: 'Ø§Ù„Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„ÙƒÙ‡Ø±Ø¨Ø§Ø¦ÙŠØ© ÙˆØ§Ù„Ø£Ø³Ù„Ø§Ùƒ', path: 'uploads/client%20logos/all_25_client_logos/seg.png' },
  { id: 'falcon-group', name: 'Falcon Group', catEn: 'Logistics Services', catAr: 'Ø®Ø¯Ù…Ø§Øª Ø§Ù„Ø¯Ø¹Ù… Ø§Ù„Ù„ÙˆØ¬Ø³ØªÙŠ', path: 'uploads/client%20logos/all_25_client_logos/falcon-group.png' },
  { id: 'johnson-arabia', name: 'Johnson Arabia', catEn: 'Logistics & Equipment', catAr: 'ØªØ£Ø¬ÙŠØ± Ø§Ù„Ù…Ø¹Ø¯Ø§Øª ÙˆØ§Ù„Ù„ÙˆØ¬Ø³ØªÙŠØ§Øª', path: 'uploads/client%20logos/all_25_client_logos/johnson-arabia.png' },
  { id: 'culligan', name: 'Culligan Water', catEn: 'Utilities & Treatment', catAr: 'Ù…Ø¹Ø§Ù„Ø¬Ø© Ø§Ù„Ù…ÙŠØ§Ù‡ ÙˆØ§Ù„Ù…Ø±Ø§ÙÙ‚', path: 'uploads/client%20logos/all_25_client_logos/culligan.png' },
  { id: 'beehive', name: 'Beehive', catEn: 'Fintech Financing', catAr: 'Ø§Ù„ØªÙ…ÙˆÙŠÙ„ Ø§Ù„Ø±Ù‚Ù…ÙŠ Ø§Ù„Ù…Ø´ØªØ±Ùƒ', path: 'uploads/client%20logos/all_25_client_logos/beehive.png' }
];

function InlineVideoCard({ cardId, video, playingCardId, setPlayingCardId, className, isLarge = false, lang }) {
  const isPlaying = playingCardId === cardId;
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  useEffect(() => {
    const player = videoRef.current;
    if (!player) return;

    if (isPlaying) {
      player.muted = false;
      player.controls = true;
      player.loop = false;
      player.currentTime = 0; // Play from beginning
      player.play().catch(() => {});
    } else {
      player.controls = false;
      player.muted = true;
      player.loop = true;
      player.pause();
      player.currentTime = 0.5; // Reset to preview thumbnail frame
    }
  }, [isPlaying]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    const player = videoRef.current;
    if (!isPlaying && player) {
      player.muted = true;
      player.loop = true;
      player.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const player = videoRef.current;
    if (!isPlaying && player) {
      player.pause();
      player.currentTime = 0.5;
    }
  };

  const handlePlayClick = (e) => {
    e.stopPropagation();
    setPlayingCardId(isPlaying ? null : cardId);
  };

  return (
    <div 
      key={cardId}
      className={`mosaic-card premium-glow-card video-card-glow-border bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text)] ${className} ${isPlaying ? 'playing' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handlePlayClick}
      style={{ cursor: 'pointer' }}
    >
      <div className="mosaic-card-media relative overflow-hidden" style={{ aspectRatio: isLarge ? '16/10' : '16/11' }}>
        <video 
          key={`video-${video.id}-${cardId}`}
          ref={videoRef}
          src={video.path}
          preload="metadata"
          loop={!isPlaying}
          muted={!isPlaying}
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-20"
          onClick={(e) => {
            if (isPlaying) {
              e.stopPropagation(); // Let browser default controls handle play/pause clicks
            }
          }}
        />

        {/* Play Icon overlay */}
        <div 
          className="video-thumbnail-overlay absolute inset-0 bg-black/40 flex items-center justify-center z-25"
          style={{ 
            opacity: isPlaying ? 0 : 1, 
            pointerEvents: isPlaying ? 'none' : 'auto',
            transition: 'opacity 0.2s ease'
          }}
        >
          <div className="play-btn-circle transform scale-90">
            <svg className="play-icon-svg w-4 h-4 text-brand-gold" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </div>
        </div>
        
        {/* Duration badge */}
        <div 
          className="absolute bottom-3 right-3 bg-black/70 border border-[var(--color-border)] text-brand-gold text-[9px] font-bold px-1.5 py-0.5 rounded tracking-wider z-25"
          style={{ 
            opacity: isPlaying ? 0 : 1, 
            transition: 'opacity 0.2s ease'
          }}
        >
          {video.duration || '0:45'}
        </div>
      </div>

      <div className="mosaic-card-info p-5 flex-1 flex flex-col justify-between z-30">
        <div>
          <span className="text-[9px] font-body font-bold text-brand-gold uppercase tracking-wider block mb-1">
            {video.client || 'Client Story'}
          </span>
          <h3 className="text-base font-heading font-bold text-[var(--color-text)] mb-2">{video.title}</h3>
          {isLarge && (
            <p 
              className="text-xs text-[var(--color-text-muted)] leading-relaxed mt-2"
              style={{
                opacity: isPlaying ? 0.3 : 1,
                transition: 'opacity 0.2s ease'
              }}
            >
              {isAr ? video.summaryAr : video.summary}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function AnimatedCounter({ endValue, duration = 1200 }) {
  const [count, setCount] = useState(0);
  const [hasRun, setHasRun] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasRun) {
        setHasRun(true);
        const end = parseInt(endValue.replace(/[^0-9]/g, ''), 10);
        if (isNaN(end)) return;
        const startTime = performance.now();
        
        const animate = (timestamp) => {
          const elapsed = timestamp - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Easing out quadratic
          const easeProgress = progress * (2 - progress);
          const currentVal = Math.floor(easeProgress * end);
          
          setCount(currentVal);
          
          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setCount(end);
          }
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.1 });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [endValue, duration, hasRun]);

  const nonNumeric = endValue.replace(/[0-9]/g, '');

  return (
    <span ref={ref}>
      {count}
      {nonNumeric}
    </span>
  );
}

function VideoThumbnail({ src, onClick }) {
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div 
      className="video-thumbnail-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <video 
        ref={videoRef}
        src={`${src}#t=0.5`}
        preload="metadata"
        loop
        muted
        playsInline
        className="video-thumbnail-media"
      />
      <div className="video-thumbnail-overlay">
        <div className="play-btn-circle">
          <svg className="play-icon-svg" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function CinematicVideoPlayer({ video, onClose, relatedVideos = [], onPlayVideo }) {
  if (!video) return null;

  return (
    <div className="video-modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="video-modal-container">
        <button 
          className="absolute top-4 right-4 z-50 w-8 h-8 rounded-full bg-black/60 border border-[var(--color-border)] text-white flex items-center justify-center hover:bg-brand-gold hover:text-black transition-colors"
          onClick={onClose}
          aria-label="Close video player"
        >
          âœ•
        </button>

        <div className="video-modal-player-wrap">
          <video 
            src={video.path} 
            controls 
            autoPlay 
            className="w-full h-full object-contain"
          />
        </div>

        <div className="p-6 bg-[var(--surface)] text-[var(--text-primary)]">
          <span className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-wider block mb-1">
            {video.client ? 'Client Story' : 'CSR Initiative'}
          </span>
          <h3 className="text-xl font-heading font-bold mb-2">{video.title}</h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
            {video.summary}
          </p>

          {relatedVideos.length > 0 && (
            <div className="border-t border-[var(--color-border)] pt-4">
              <span className="text-[9px] font-body font-bold text-brand-gold uppercase tracking-widest block mb-3">Related Video Stories</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedVideos.slice(0, 4).map(rv => (
                  <div 
                    key={rv.id} 
                    className="group cursor-pointer bg-[var(--background)]/60 border border-[var(--color-border)] p-3 rounded hover:border-brand-gold transition-all"
                    onClick={() => onPlayVideo(rv)}
                  >
                    <div className="text-[10px] font-heading font-bold text-[var(--text-primary)] truncate group-hover:text-brand-gold transition-colors">{rv.title}</div>
                    <div className="text-[8px] text-[var(--text-secondary)] uppercase mt-1">{rv.client || 'CSR Case'}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PageScrollTracker({ sections, lang }) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  return (
    <div className="page-scroll-tracker">
      {sections.map(s => {
        const isActive = activeSection === s.id;
        return (
          <div 
            key={s.id} 
            className={`tracker-node-item ${isActive ? 'active' : ''}`}
            onClick={() => {
              const el = document.getElementById(s.id);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <div className="tracker-dot"></div>
            <span className="tracker-label">
              {isAr ? s.labelAr : s.labelEn}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const OFFICES = [
  { 
    name: "Dubai HQ", 
    city: "Dubai, UAE",
    address: "Bay Square 2, Level 8, Business Bay, Dubai, UAE", 
    phone: "+971 4 XXX XXXX", 
    email: "info@lawgicalgroup.com",
    hours: "Mon â€“ Fri: 9:00 AM â€“ 6:00 PM\nSat: 9:00 AM â€“ 1:00 PM",
    img: "/images/insights/corporate_law.png"
  },
  { 
    name: "Abu Dhabi", 
    city: "Abu Dhabi, UAE",
    address: "Al Sila Tower, Level 24, ADGM Square, Al Maryah Island, Abu Dhabi, UAE", 
    phone: "+971 2 XXX XXXX", 
    email: "abudhabi@lawgicalgroup.com",
    hours: "Mon â€“ Fri: 9:00 AM â€“ 6:00 PM",
    img: "/images/insights/transactions.png"
  },
  { 
    name: "Riyadh", 
    city: "Riyadh, KSA",
    address: "King Abdullah Financial District (KAFD), Riyadh, Saudi Arabia", 
    phone: "+966 11 XXX XXXX", 
    email: "riyadh@lawgicalgroup.com",
    hours: "Sun â€“ Thu: 9:00 AM â€“ 6:00 PM",
    img: "/images/insights/real_estate.png"
  }
];

function OfficeAccordion() {
  const [expanded, setExpanded] = useState(0);

  return (
    <div className="flex flex-col md:flex-row min-h-[400px] md:h-[350px] gap-4 mt-8 w-full">
      {OFFICES.map((office, idx) => {
        const isExpanded = expanded === idx;
        return (
          <div
            key={office.name}
            className={`relative flex flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--surface)] transition-all duration-500 ease-in-out cursor-pointer ${isExpanded ? 'flex-[4]' : 'flex-[1]'}`}
            onMouseEnter={() => setExpanded(idx)}
            onClick={() => setExpanded(idx)}
            role="button"
            aria-expanded={isExpanded}
            aria-label={`View ${office.name} office`}
          >
            {/* Background image */}
            <img src={office.img} alt={office.name} className="absolute inset-0 w-full h-full object-cover opacity-15 group-hover:opacity-25 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-navy/95 to-transparent"></div>
            
            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
              {/* Header */}
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-body font-bold text-brand-gold uppercase tracking-widest block">{office.city}</span>
                  <h3 className="text-lg font-heading font-bold text-[var(--text-primary)] mt-1">{office.name}</h3>
                </div>
                {!isExpanded && (
                  <span className="text-brand-gold text-sm ml-2">ðŸ“</span>
                )}
              </div>

              {/* Expanded details */}
              {isExpanded ? (
                <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 border-t border-[var(--color-border)] pt-4 text-xs text-[var(--text-secondary)]">
                    <div className="flex flex-col gap-4">
                      <div>
                        <span className="font-bold text-brand-gold uppercase text-[9px] tracking-wider block mb-1">Address</span>
                        <p className="text-[var(--text-primary)] leading-relaxed">{office.address}</p>
                      </div>
                      <div>
                        <span className="font-bold text-brand-gold uppercase text-[9px] tracking-wider block mb-1">Contact Details</span>
                        <p className="text-[var(--text-primary)]">ðŸ“ž {office.phone}</p>
                        <p className="text-[var(--text-primary)]">âœ‰ {office.email}</p>
                      </div>
                    </div>
                    <div className="flex flex-col justify-between">
                      <div>
                        <span className="font-bold text-brand-gold uppercase text-[9px] tracking-wider block mb-1">Office Hours</span>
                        <p className="text-[var(--text-primary)] leading-relaxed" style={{ whiteSpace: 'pre-line' }}>{office.hours}</p>
                      </div>
                      <a href="#" className="inline-block mt-4 text-brand-gold font-body font-bold uppercase tracking-wider hover:translate-x-1 transition-transform">
                        View on Google Maps â†’
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="hidden md:block select-none pointer-events-none opacity-25">
                  <span className="text-[9px] uppercase tracking-widest text-[var(--text-secondary)] font-bold transform -rotate-90 origin-left block whitespace-nowrap mt-4 pl-4">Expand Details</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function CareersPage({ onNav, lang = 'en' }) {
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  const benefits = [
    {
      title: isZh ? 'ä¸“ä¸šæˆé•¿' : (isAr ? 'Ø§Ù„ØªØ·ÙˆÙŠØ± Ø§Ù„Ù…Ù‡Ù†ÙŠ' : 'Professional Development'),
      desc: isZh ? 'æä¾›å¹´åº¦åŸ¹è®­é¢„ç®—ï¼Œå‚åŠ è¡Œä¸šé¢†å…ˆæ³•åŠ¡ä¼šè®®ï¼Œä»¥åŠèµ„æ·±åˆä¼™äººæä¾›çš„ç»“æž„åŒ–å¯¼å¸ˆæŒ‡å¯¼è®¡åˆ’ã€‚' : (isAr ? 'Ù…ÙŠØ²Ø§Ù†ÙŠØ© ØªØ¯Ø±ÙŠØ¨ Ø³Ù†ÙˆÙŠØ©ØŒ ÙˆØ­Ø¶ÙˆØ± Ø§Ù„Ù…Ø¤ØªÙ…Ø±Ø§Øª Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø§Ù„Ø±Ø§Ø¦Ø¯Ø©ØŒ ÙˆØ¨Ø±Ù†Ø§Ù…Ø¬ Ø¥Ø±Ø´Ø§Ø¯ ÙˆØªÙˆØ¬ÙŠÙ‡ Ù…Ù†Ø¸Ù… Ù…Ù† Ù‚Ø¨Ù„ Ø§Ù„Ø´Ø±ÙƒØ§Ø¡ Ø§Ù„ÙƒØ¨Ø§Ø±.' : 'Annual training budget, access to leading legal conferences, and a structured mentorship programme from senior partners.')
    },
    {
      title: isZh ? 'ç«žäº‰åŠ›çš„è–ªé…¬ç¦åˆ©' : (isAr ? 'Ø±ÙˆØ§ØªØ¨ ÙˆÙ…Ø²Ø§ÙŠØ§ ØªÙ†Ø§ÙØ³ÙŠØ©' : 'Competitive Compensation'),
      desc: isZh ? 'æä¾›è¡Œä¸šé¢†å…ˆ the è–ªé…¬æ°´å¹³ã€ç»©æ•ˆå¥–é‡‘ä»¥åŠä¸ºæ‚¨å’Œæ‚¨çš„å®¶åº­å®šåˆ¶çš„å…¨æ–¹ä½å¥åº·ç¦åˆ©ã€‚' : (isAr ? 'Ø±ÙˆØ§ØªØ¨ Ø±Ø§Ø¦Ø¯Ø© ÙÙŠ Ø§Ù„Ø³ÙˆÙ‚ØŒ ÙˆÙ…ÙƒØ§ÙØ¢Øª Ø£Ø¯Ø§Ø¡ØŒ ÙˆÙ…Ø²Ø§ÙŠØ§ ØµØ­ÙŠØ© Ø´Ø§Ù…Ù„Ø© Ù„Ùƒ ÙˆÙ„Ø¹Ø§Ø¦Ù„ØªÙƒ.' : 'Market-leading salaries, performance bonuses, and comprehensive health and wellness benefits for you and your family.')
    },
    {
      title: isZh ? 'å…¨çƒè§†é‡Žä¸Žèˆžå°' : (isAr ? 'Ø§Ù„Ø¹Ù…Ù„ Ø¹Ù„Ù‰ Ø§Ù„Ø³Ø§Ø­Ø© Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ©' : 'Global Exposure'),
      desc: isZh ? 'ä¸Žå›½é™…é¡¶å°–å¾‹æ‰€å’Œå…¨çƒå®¢æˆ·å¹¶è‚©åä½œï¼Œå‚ä¸Žå„ç±»è·¨å¢ƒäº¤æ˜“å’Œè·¨å¸æ³•ç®¡è¾–åŒºçš„é‡è¦æ³•åŠ¡ã€‚' : (isAr ? 'Ø§Ù„Ø¹Ù…Ù„ Ø¹Ù„Ù‰ ØµÙÙ‚Ø§Øª Ø¹Ø§Ø¨Ø±Ø© Ù„Ù„Ø­Ø¯ÙˆØ¯ ÙˆÙ‚Ø¶Ø§ÙŠØ§ Ù…ØªØ¹Ø¯Ø¯Ø© Ø§Ù„Ø§Ø®ØªØµØ§ØµØ§Øª Ø§Ù„Ù‚Ø¶Ø§Ø¦ÙŠØ© Ø¬Ù†Ø¨Ø§Ù‹ Ø¥Ù„Ù‰ Ø¬Ù†Ø¨ Ù…Ø¹ ÙƒØ¨Ø±Ù‰ Ø§Ù„Ø´Ø±ÙƒØ§Øª ÙˆØ§Ù„Ø¹Ù…Ù„Ø§Ø¡ Ø§Ù„Ø¯ÙˆÙ„ÙŠÙŠÙ†.' : 'Work on cross-border transactions and multi-jurisdictional matters alongside leading international firms and clients.')
    },
  ];

  const testimonials = [
    {
      quote: isZh ? "åŠ å…¥ Lawgical æ˜¯æˆ‘åšè¿‡çš„æœ€ä½³èŒä¸šå†³å®šã€‚è¿™é‡Œçš„å·¥ä½œè´¨é‡æžå…¶å‡ºè‰²ï¼Œå›¢é˜Ÿå‘è‡ªå†…å¿ƒåœ°æ”¯æŒä½ çš„ä¸ªäººæˆé•¿ã€‚" : (isAr ? "ÙƒØ§Ù† Ø§Ù†Ø¶Ù…Ø§Ù…ÙŠ Ø¥Ù„Ù‰ Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ Ø£ÙØ¶Ù„ Ù‚Ø±Ø§Ø± Ù…Ù‡Ù†ÙŠ Ø§ØªØ®Ø°ØªÙ‡. Ø¬ÙˆØ¯Ø© Ø§Ù„Ø¹Ù…Ù„ Ø§Ø³ØªØ«Ù†Ø§Ø¦ÙŠØ© ÙˆØ§Ù„Ù†Ù‡Ø¬ Ø§Ù„Ø¹Ø§Ù… ÙŠØ³ØªØ«Ù…Ø± Ø­Ù‚Ø§Ù‹ ÙÙŠ Ù†Ù…Ùˆ Ø§Ù„ÙØ±Ø¯." : "Joining Lawgical was the best professional decision I've made. The quality of work is exceptional and the team genuinely invests in your growth."),
      name: isZh ? "èµ„æ·±åç†å¾‹å¸ˆ" : (isAr ? "Ù…Ø­Ø§Ù…Ù Ù…Ø´Ø§Ø±Ùƒ Ø£ÙˆÙ„" : "Senior Associate"),
      dept: isZh ? "å…¬å¸æ³•ä¸Žå¹¶è´­é‡ç»„éƒ¨" : (isAr ? "ÙØ±ÙŠÙ‚ Ø§Ù„Ø´Ø±ÙƒØ§Øª ÙˆØ§Ù„Ø¯Ù…Ø¬ ÙˆØ§Ù„Ø§Ø³ØªØ­ÙˆØ§Ø°" : "Corporate & M&A Team")
    },
    {
      quote: isZh ? "è®© Lawgical è„±é¢–è€Œå‡ºçš„æ˜¯ä¼ä¸šæ–‡åŒ–ã€‚ä»Žå…¥èŒç¬¬ä¸€å¤©èµ·ï¼Œä½ å°±è¢«å……åˆ†ä¿¡ä»»å¹¶èµ‹äºˆçœŸæ­£çš„ä¸šåŠ¡è´£ä»» â€”â€” è€Œéžä»…æ˜¯è¡Œæ”¿äº‹åŠ¡ã€‚" : (isAr ? "Ù…Ø§ ÙŠÙ…ÙŠØ² Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ Ù‡Ùˆ Ø§Ù„Ø«Ù‚Ø§ÙØ© ÙˆØ§Ù„Ø¨ÙŠØ¦Ø© Ø§Ù„Ø¹Ø§Ù…Ø©. ØªØ­Ø¸Ù‰ Ø¨Ø§Ù„Ø«Ù‚Ø© ÙˆØ§Ù„Ù…Ø³Ø¤ÙˆÙ„ÙŠØ© Ø§Ù„ÙƒØ§Ù…Ù„Ø© Ù…Ù†Ø° Ø§Ù„ÙŠÙˆÙ… Ø§Ù„Ø£ÙˆÙ„ â€” ÙˆÙ„ÙŠØ³ Ù…Ø¬Ø±Ø¯ Ø§Ù„Ù…Ù‡Ø§Ù… Ø§Ù„Ø¥Ø¯Ø§Ø±ÙŠØ©." : "What sets Lawgical apart is the culture. You're trusted from day one and given real responsibility â€” not just administrative tasks."),
      name: isZh ? "åç†å¾‹å¸ˆ" : (isAr ? "Ù…Ø­Ø§Ù…Ù Ù…Ø´Ø§Ø±Ùƒ" : "Associate"),
      dept: isZh ? "å•†ä¸šè¯‰è®¼éƒ¨" : (isAr ? "ÙØ±ÙŠÙ‚ Ø§Ù„ØªÙ‚Ø§Ø¶ÙŠ Ø§Ù„ØªØ¬Ø§Ø±ÙŠ" : "Commercial Litigation Team")
    },
  ];

  const openings = [
    { 
      id: 1, 
      title: isZh ? 'å…¬å¸æ³•äº‹åŠ¡åç†å¾‹å¸ˆ' : (isAr ? 'Ù…Ø­Ø§Ù…Ù Ù…Ø´Ø§Ø±Ùƒ - Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ø´Ø±ÙƒØ§Øª' : 'Corporate Associate'), 
      level: isZh ? '2-5å¹´ PQE æ‰§ä¸šç»éªŒ' : (isAr ? '2-5 Ø³Ù†ÙˆØ§Øª Ø®Ø¨Ø±Ø© Ø¨Ø¹Ø¯ Ø§Ù„ØªØ£Ù‡ÙŠÙ„' : '2â€“5 Years PQE'), 
      dept: isZh ? 'å…¬å¸ä¸Žå•†ä¸šæ³•' : (isAr ? 'Ø§Ù„Ø´Ø±ÙƒØ§Øª ÙˆØ§Ù„ØªØ¬Ø§Ø±Ø©' : 'Corporate & Commercial'), 
      location: isZh ? 'è¿ªæ‹œ' : (isAr ? 'Ø¯Ø¨ÙŠ' : 'Dubai'), 
      type: isZh ? 'å…¨èŒ' : (isAr ? 'Ø¯ÙˆØ§Ù… ÙƒØ§Ù…Ù„' : 'Full-time') 
    },
    { 
      id: 2, 
      title: isZh ? 'è¯‰è®¼å¾‹å¸ˆåŠ©ç† / è¾…åŠ©æ³•åŠ¡' : (isAr ? 'Ù…Ø³Ø§Ø¹Ø¯ Ù‚Ø§Ù†ÙˆÙ†ÙŠ - ØªÙ‚Ø§Ø¶ÙŠ ØªØ¬Ø§Ø±ÙŠ' : 'Litigation Paralegal'), 
      level: isZh ? '1-3å¹´ ç›¸å…³æ³•åŠ¡å·¥ä½œç»éªŒ' : (isAr ? '1-3 Ø³Ù†ÙˆØ§Øª Ø®Ø¨Ø±Ø©' : '1â€“3 Years Experience'), 
      dept: isZh ? 'å•†ä¸šè¯‰è®¼äº‰è®®' : (isAr ? 'Ø§Ù„ØªÙ‚Ø§Ø¶ÙŠ Ø§Ù„ØªØ¬Ø§Ø±ÙŠ' : 'Commercial Litigation'), 
      location: isZh ? 'è¿ªæ‹œ' : (isAr ? 'Ø¯Ø¨ÙŠ' : 'Dubai'), 
      type: isZh ? 'å…¨èŒ' : (isAr ? 'Ø¯ÙˆØ§Ù… ÙƒØ§Ù…Ù„' : 'Full-time') 
    },
    { 
      id: 3, 
      title: isZh ? 'å¹¶è´­äº‹åŠ¡èµ„æ·±åç†å¾‹å¸ˆ' : (isAr ? 'Ù…Ø­Ø§Ù…Ù Ù…Ø´Ø§Ø±Ùƒ Ø£ÙˆÙ„ - Ø§Ù„Ø¯Ù…Ø¬ ÙˆØ§Ù„Ø§Ø³ØªØ­ÙˆØ§Ø°' : 'Senior Associate, M&A'), 
      level: isZh ? '5å¹´ä»¥ä¸Š PQE æ‰§ä¸šç»éªŒ' : (isAr ? '5+ Ø³Ù†ÙˆØ§Øª Ø®Ø¨Ø±Ø© Ø¨Ø¹Ø¯ Ø§Ù„ØªØ£Ù‡ÙŠÙ„' : '5+ Years PQE'), 
      dept: isZh ? 'å¹¶è´­é‡ç»„ä¸Žäº¤æ˜“' : (isAr ? 'Ø§Ù„Ø¯Ù…Ø¬ ÙˆØ§Ù„Ø§Ø³ØªØ­ÙˆØ§Ø°' : 'Mergers & Acquisitions'), 
      location: isZh ? 'è¿ªæ‹œ' : (isAr ? 'Ø¯Ø¨ÙŠ' : 'Dubai'), 
      type: isZh ? 'å…¨èŒ' : (isAr ? 'Ø¯ÙˆØ§Ù… ÙƒØ§Ù…Ù„' : 'Full-time') 
    },
  ];

  const T = {
    en: {
      eyebrow: 'Join Our Team',
      title: 'Build Your Career at Lawgical',
      desc: 'We are always looking for talented, driven lawyers and legal professionals who share our commitment to excellence.',
      lifeEyebrow: 'Life at Lawgical',
      lifeTitle: 'Why Work With Us',
      peopleEyebrow: 'Our People Say',
      peopleTitle: 'Voices from the Team',
      openEyebrow: 'Open Positions',
      openTitle: 'Current Vacancies',
      applyBtn: 'Apply Now',
      speculativeText: "Don't see a role that fits? We're always interested in exceptional talent.",
      speculativeBtn: 'Send a Speculative CV'
    },
    ar: {
      eyebrow: 'Ø§Ù†Ø¶Ù… Ø¥Ù„Ù‰ ÙØ±ÙŠÙ‚Ù†Ø§',
      title: 'Ø§Ø¨Ù†Ù Ù…Ø³ÙŠØ±ØªÙƒ Ø§Ù„Ù…Ù‡Ù†ÙŠØ© ÙÙŠ Ù„ÙˆØ¬ÙŠÙƒØ§Ù„',
      desc: 'Ù†Ø­Ù† Ù†Ø¨Ø­Ø« Ø¯Ø§Ø¦Ù…Ø§Ù‹ Ø¹Ù† Ø§Ù„Ù…Ø­Ø§Ù…ÙŠÙ† Ø§Ù„Ù…ÙˆÙ‡ÙˆØ¨ÙŠÙ† ÙˆØ§Ù„Ø´ØºÙˆÙÙŠÙ† ÙˆØ§Ù„Ù…Ù‡Ù†ÙŠÙŠÙ† Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠÙŠÙ† Ø§Ù„Ø°ÙŠÙ† ÙŠØ´Ø§Ø±ÙƒÙˆÙ†Ù†Ø§ Ø§Ù„ØªØ²Ø§Ù…Ù†Ø§ Ø¨Ø§Ù„ØªÙ…ÙŠØ².',
      lifeEyebrow: 'Ø§Ù„Ø­ÙŠØ§Ø© ÙÙŠ Ù„ÙˆØ¬ÙŠÙƒØ§Ù„',
      lifeTitle: 'Ù„Ù…Ø§Ø°Ø§ ØªØ¹Ù…Ù„ Ù…Ø¹Ù†Ø§ØŸ',
      peopleEyebrow: 'Ù…Ø§Ø°Ø§ ÙŠÙ‚ÙˆÙ„ Ù…ÙˆØ¸ÙÙˆÙ†Ø§ØŸ',
      peopleTitle: 'Ø£ØµÙˆØ§Øª Ù…Ù† Ø§Ù„ÙØ±ÙŠÙ‚',
      openEyebrow: 'Ø§Ù„ÙØ±Øµ Ø§Ù„Ù…ØªØ§Ø­Ø©',
      openTitle: 'Ø§Ù„ÙˆØ¸Ø§Ø¦Ù Ø§Ù„Ø´Ø§ØºØ±Ø© Ø§Ù„Ø­Ø§Ù„ÙŠØ©',
      applyBtn: 'Ù‚Ø¯Ù… Ø§Ù„Ø¢Ù†',
      speculativeText: 'Ø£Ù„Ø§ ØªØ±Ù‰ Ø¯ÙˆØ±Ø§Ù‹ Ù…Ù†Ø§Ø³Ø¨Ø§Ù‹ Ù„ÙƒØŸ Ù†Ø­Ù† Ù…Ù‡ØªÙ…ÙˆÙ† Ø¯Ø§Ø¦Ù…Ø§Ù‹ Ø¨Ø§Ù„Ù…ÙˆØ§Ù‡Ø¨ Ø§Ù„Ø§Ø³ØªØ«Ù†Ø§Ø¦ÙŠØ©.',
      speculativeBtn: 'Ø£Ø±Ø³Ù„ Ø³ÙŠØ±ØªÙƒ Ø§Ù„Ø°Ø§ØªÙŠØ© Ø§Ù„Ø¹Ø§Ù…Ø©'
    },
    zh: {
      eyebrow: 'åŠ å…¥æˆ‘ä»¬',
      title: 'åœ¨ Lawgical å¼€å¯æ‚¨çš„èŒä¸šç”Ÿæ¶¯',
      desc: 'æˆ‘ä»¬å§‹ç»ˆåœ¨å¯»æ‰¾æ‰åŽæ¨ªæº¢ã€å……æ»¡å¹²åŠ²ã€ä¸Žæˆ‘ä»¬å…±åŒè¿½æ±‚å“è¶Šçš„å¾‹å¸ˆåŠæ³•åŠ¡ä¸“ä¸šç²¾è‹±ã€‚',
      lifeEyebrow: 'åœ¨ Lawgical çš„å·¥ä½œä¸Žç”Ÿæ´»',
      lifeTitle: 'ä¸ºä»€ä¹ˆé€‰æ‹©æˆ‘ä»¬',
      peopleEyebrow: 'å›¢é˜Ÿå¿ƒå£°',
      peopleTitle: 'æ¥è‡ªå†…éƒ¨å‘˜å·¥çš„å£°éŸ³',
      openEyebrow: 'èŒä½ç©ºç¼º',
      openTitle: 'å½“å‰æ‹›è˜å²—ä½',
      applyBtn: 'ç«‹å³ç”³è¯·',
      speculativeText: 'æ²¡æœ‰æ‰¾åˆ°å®Œå…¨åŒ¹é…çš„èŒä½ï¼Ÿæˆ‘ä»¬å§‹ç»ˆå¯¹å“è¶Šçš„äººæ‰æ•žå¼€å¤§é—¨ã€‚',
      speculativeBtn: 'å‘é€è‡ªèç®€åŽ†'
    }
  }[lang] || {};

  return (
    <main className="bg-[var(--background)] text-[var(--text-primary)]">
      {/* Dark Header */}
      <section className="section bg-[var(--surface)] pt-32 pb-24 border-b border-[var(--color-border)]">
        <div className="container">
          <div style={{ maxWidth: 620 }}>
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6">{T.title}</h1>
            <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              {T.desc}
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-[var(--background)]">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.lifeEyebrow}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold">{T.lifeTitle}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map(b => (
              <div key={b.title} className="card bg-[var(--surface)]/80 border border-[var(--color-border)] p-8 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center font-heading text-lg font-bold text-brand-gold mb-6">
                  {b.title[0]}
                </div>
                <h3 className="text-xl font-heading font-bold text-[var(--text-primary)] mb-3">{b.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-[var(--surface)]">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.peopleEyebrow}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--text-primary)]">{T.peopleTitle}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="p-8 border border-[var(--color-border)] bg-[var(--background)]/60 rounded-lg border-l-4 border-l-brand-gold">
                <p className="font-heading italic text-lg text-[var(--text-primary)] leading-relaxed mb-6">"{t.quote}"</p>
                <div className="text-xs font-body font-bold text-brand-gold uppercase tracking-wider">{t.name}</div>
                <div className="text-xs text-[var(--text-secondary)] mt-1">{t.dept}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section bg-[var(--background)]">
        <div className="container">
          <div className="flex flex-wrap justify-between items-end mb-12 gap-6">
            <div>
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.openEyebrow}</span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold">{T.openTitle}</h2>
            </div>
          </div>
          <div className="flex flex-col gap-4 mb-12">
            {openings.map(j => (
              <div key={j.id} className="p-6 bg-[var(--surface)] border border-[var(--color-border)] rounded-lg flex flex-wrap items-center justify-between gap-6 hover:border-brand-gold transition-all duration-300">
                <div>
                  <div className="font-heading text-lg font-bold text-[var(--text-primary)] mb-2">{j.title}</div>
                  <div className="flex flex-wrap gap-4 items-center text-xs text-[var(--text-secondary)]">
                    <span className="bg-brand-gold/15 text-brand-gold px-2.5 py-0.5 rounded font-semibold">{j.dept}</span>
                    <span>ðŸ“ {j.location}</span>
                    <span>â± {j.type}</span>
                    <span>{j.level}</span>
                  </div>
                </div>
                <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-6 py-2 text-xs font-semibold uppercase tracking-wider" onClick={() => onNav('contact')}>{T.applyBtn}</button>
              </div>
            ))}
          </div>
          <div className="text-center p-8 border border-dashed border-[var(--color-border)] rounded-lg bg-[var(--surface)]/40 text-[var(--text-secondary)] text-sm">
            <p className="mb-4">{T.speculativeText}</p>
            <button className="btn btn-outline-white border border-[var(--color-border)] hover:bg-[var(--color-accent-muted)] text-[var(--text-primary)] px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('contact')}>{T.speculativeBtn}</button>
          </div>
        </div>
      </section>
    </main>
  );
}

function ContactPage({ lang = 'en' }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', practice: '', message: '' });
  const [selectedIdx, setSelectedIdx] = useState(0);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  const T = {
    en: {
      eyebrow: 'Get in Touch',
      title: 'Contact Our Team',
      desc: 'Reach out to discuss your legal needs. Our team typically responds within one business day.',
      formHeader: 'Book a Consultation',
      formDesc: 'Fill in the form and a member of our team will be in touch shortly.',
      successHeader: 'Message Received',
      successDesc: 'Thank you. We will be in touch within one business day.',
      labelName: 'Full Name *',
      placeholderName: 'Your full name',
      labelEmail: 'Email Address *',
      labelPhone: 'Phone Number',
      labelPractice: 'Area of Law',
      labelMessage: 'Your Message *',
      placeholderMessage: 'Please briefly describe your legal matter...',
      submitBtn: 'Send Message',
      disclaimer: 'By submitting, you agree to our Privacy Policy. All information is treated in strict confidence.',
      officeHeader: 'Dubai Office',
      labelAddress: 'Address',
      labelPhoneShort: 'Phone',
      labelEmailShort: 'Email',
      labelHours: 'Office Hours',
      dubaiAddressVal: 'Unit 1602, Al Moosa Tower 2,\nSheikh Zayed Road, Dubai, UAE',
      dubaiHoursVal: 'Mon â€“ Fri: 9:00 AM â€“ 6:00 PM\nSat: 9:00 AM â€“ 1:00 PM',
      presenceEyebrow: 'OUR REGIONAL PRESENCE',
      presenceTitle: 'GCC Office Network',
      dubaiMapTitle: 'Dubai Office Map'
    },
    ar: {
      eyebrow: 'ØªÙˆØ§ØµÙ„ Ù…Ø¹Ù†Ø§',
      title: 'Ø§ØªØµÙ„ Ø¨ÙØ±ÙŠÙ‚Ù†Ø§',
      desc: 'ØªÙˆØ§ØµÙ„ Ù…Ø¹Ù†Ø§ Ù„Ù…Ù†Ø§Ù‚Ø´Ø© Ø§Ø­ØªÙŠØ§Ø¬Ø§ØªÙƒ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ©. ÙŠØ³ØªØ¬ÙŠØ¨ ÙØ±ÙŠÙ‚Ù†Ø§ Ø¹Ø§Ø¯Ø©Ù‹ Ø®Ù„Ø§Ù„ ÙŠÙˆÙ… Ø¹Ù…Ù„ ÙˆØ§Ø­Ø¯.',
      formHeader: 'Ø§Ø­Ø¬Ø² Ø§Ø³ØªØ´Ø§Ø±Ø©',
      formDesc: 'Ø§Ù…Ù„Ø£ Ø§Ù„Ù†Ù…ÙˆØ°Ø¬ ÙˆØ³ÙŠØªÙˆØ§ØµÙ„ Ù…Ø¹Ùƒ Ø£Ø­Ø¯ Ø£Ø¹Ø¶Ø§Ø¡ ÙØ±ÙŠÙ‚Ù†Ø§ Ù‚Ø±ÙŠØ¨Ù‹Ø§.',
      successHeader: 'ØªÙ… Ø§Ø³ØªÙ„Ø§Ù… Ø§Ù„Ø±Ø³Ø§Ù„Ø©',
      successDesc: 'Ø´ÙƒØ±Ù‹Ø§ Ù„Ùƒ. Ø³Ù†ØªÙˆØ§ØµÙ„ Ù…Ø¹Ùƒ Ø®Ù„Ø§Ù„ ÙŠÙˆÙ… Ø¹Ù…Ù„ ÙˆØ§Ø­Ø¯.',
      labelName: 'Ø§Ù„Ø§Ø³Ù… Ø§Ù„ÙƒØ§Ù…Ù„ *',
      placeholderName: 'Ø§Ø³Ù…Ùƒ Ø§Ù„ÙƒØ§Ù…Ù„',
      labelEmail: 'Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ *',
      labelPhone: 'Ø±Ù‚Ù… Ø§Ù„Ù‡Ø§ØªÙ',
      labelPractice: 'Ù…Ø¬Ø§Ù„ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†',
      labelMessage: 'Ø±Ø³Ø§Ù„ØªÙƒ *',
      placeholderMessage: 'ÙŠØ±Ø¬Ù‰ ÙˆØµÙ Ù…Ø³Ø£Ù„ØªÙƒ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø¨Ø¥ÙŠØ¬Ø§Ø²...',
      submitBtn: 'Ø¥Ø±Ø³Ø§Ù„ Ø§Ù„Ø±Ø³Ø§Ù„Ø©',
      disclaimer: 'Ø¨Ø§Ù„Ø¥Ø±Ø³Ø§Ù„ØŒ ÙØ¥Ù†Ùƒ ØªÙˆØ§ÙÙ‚ Ø¹Ù„Ù‰ Ø³ÙŠØ§Ø³Ø© Ø§Ù„Ø®ØµÙˆØµÙŠØ© Ø§Ù„Ø®Ø§ØµØ© Ø¨Ù†Ø§. ÙŠØªÙ… Ø§Ù„ØªØ¹Ø§Ù…Ù„ Ù…Ø¹ Ø¬Ù…ÙŠØ¹ Ø§Ù„Ù…Ø¹Ù„ÙˆÙ…Ø§Øª Ø¨Ø³Ø±ÙŠØ© ØªØ§Ù…Ø©.',
      officeHeader: 'Ù…ÙƒØªØ¨ Ø¯Ø¨ÙŠ',
      labelAddress: 'Ø§Ù„Ø¹Ù†ÙˆØ§Ù†',
      labelPhoneShort: 'Ø§Ù„Ù‡Ø§ØªÙ',
      labelEmailShort: 'Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ',
      labelHours: 'Ø³Ø§Ø¹Ø§Øª Ø§Ù„Ø¹Ù…Ù„',
      dubaiAddressVal: 'ÙˆØ­Ø¯Ø© 1602ØŒ Ø¨Ø±Ø¬ Ø§Ù„Ù…ÙˆØ³Ù‰ 2ØŒ\nØ´Ø§Ø±Ø¹ Ø§Ù„Ø´ÙŠØ® Ø²Ø§ÙŠØ¯ØŒ Ø¯Ø¨ÙŠØŒ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª',
      dubaiHoursVal: 'Ø§Ù„Ø¥Ø«Ù†ÙŠÙ† â€“ Ø§Ù„Ø¬Ù…Ø¹Ø©: 9:00 Øµ â€“ 6:00 Ù…\nØ§Ù„Ø³Ø¨Øª: 9:00 Øµ â€“ 1:00 Ù…',
      presenceEyebrow: 'ØªÙˆØ§Ø¬Ø¯Ù†Ø§ Ø§Ù„Ø¥Ù‚Ù„ÙŠÙ…ÙŠ',
      presenceTitle: 'Ø´Ø¨ÙƒØ© Ù…ÙƒØ§ØªØ¨Ù†Ø§ ÙÙŠ Ø¯ÙˆÙ„ Ø§Ù„Ø®Ù„ÙŠØ¬',
      dubaiMapTitle: 'Ø®Ø±ÙŠØ·Ø© Ù…ÙƒØªØ¨ Ø¯Ø¨ÙŠ'
    },
    zh: {
      eyebrow: 'å–å¾—è”ç³»',
      title: 'è”ç³»æˆ‘ä»¬çš„å›¢é˜Ÿ',
      desc: 'æ¬¢è¿Žä¸Žæˆ‘ä»¬è”ç³»ä»¥è®¨è®ºæ‚¨çš„æ³•å¾‹éœ€æ±‚ã€‚æˆ‘ä»¬çš„å›¢é˜Ÿé€šå¸¸ä¼šåœ¨ä¸€ä¸ªå·¥ä½œæ—¥å†…å›žå¤ã€‚',
      formHeader: 'é¢„çº¦å’¨è¯¢',
      formDesc: 'è¯·å¡«å†™ä»¥ä¸‹è¡¨æ ¼ï¼Œæˆ‘ä»¬çš„å›¢é˜Ÿæˆå‘˜å°†å°½å¿«ä¸Žæ‚¨è”ç³»ã€‚',
      successHeader: 'æ‚¨çš„æ¶ˆæ¯å·²æ”¶åˆ°',
      successDesc: 'æ„Ÿè°¢æ‚¨çš„æ¥ä¿¡ã€‚æˆ‘ä»¬å°†åœ¨ä¸€ä¸ªå·¥ä½œæ—¥å†…ä¸Žæ‚¨è”ç³»ã€‚',
      labelName: 'å®Œæ•´å§“å *',
      placeholderName: 'æ‚¨çš„å§“å',
      labelEmail: 'ç”µå­é‚®ç®± *',
      labelPhone: 'ç”µè¯å·ç ',
      labelPractice: 'ä¸šåŠ¡é¢†åŸŸ',
      labelMessage: 'æ‚¨çš„ç•™è¨€ *',
      placeholderMessage: 'è¯·ç®€è¦æè¿°æ‚¨çš„æ³•å¾‹è¯‰æ±‚...',
      submitBtn: 'å‘é€ç•™è¨€',
      disclaimer: 'æäº¤æ­¤è¡¨å•å³è¡¨ç¤ºæ‚¨åŒæ„æˆ‘ä»¬çš„éšç§æ”¿ç­–ã€‚æ‰€æœ‰ä¿¡æ¯éƒ½å°†ä¸¥æ ¼ä¿å¯†ã€‚',
      officeHeader: 'è¿ªæ‹œæ€»éƒ¨åŠžå…¬å®¤',
      labelAddress: 'åŠžå…¬åœ°å€',
      labelPhoneShort: 'è”ç³»ç”µè¯',
      labelEmailShort: 'ç”µå­é‚®ä»¶',
      labelHours: 'å·¥ä½œæ—¶é—´',
      dubaiAddressVal: 'é˜¿è”é…‹è¿ªæ‹œè°¢èµ«æ‰Žè€¶å¾·è·¯é˜¿å°”ç©†è¨2å·å¤§åŽ¦1602å®¤',
      dubaiHoursVal: 'å‘¨ä¸€è‡³å‘¨äº”: 9:00 AM â€“ 6:00 PM\nå‘¨å…­: 9:00 AM â€“ 1:00 PM',
      presenceEyebrow: 'æˆ‘ä»¬çš„åŒºåŸŸç‰ˆå›¾',
      presenceTitle: 'æµ·åˆä¼šï¼ˆGCCï¼‰åŠžå…¬å®¤ç½‘ç»œ',
      dubaiMapTitle: 'è¿ªæ‹œæ€»éƒ¨åŠžå…¬å®¤åœ°å›¾'
    }
  }[lang] || {};

  const practices = isZh ? [
    'å…¬å¸ä¸Žå•†ä¸šæ³•', 'å¹¶è´­ä¸Žé‡ç»„', 'åŠ³åŠ¨ä¸Žå°±ä¸šæ³•',
    'å•†ä¸šè¯‰è®¼', 'æˆ¿åœ°äº§ä¸Žè´¢äº§æ³•', 'é“¶è¡Œä¸Žé‡‘èžæ³•',
    'çŸ¥è¯†äº§æƒä¿æŠ¤', 'å…¶ä»– / ä¸€èˆ¬å’¨è¯¢'
  ] : (isAr ? [
    'Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ø´Ø±ÙƒØ§Øª ÙˆØ§Ù„ØªØ¬Ø§Ø±Ø©', 'Ø§Ù„Ø§Ù†Ø¯Ù…Ø§Ø¬ ÙˆØ§Ù„Ø§Ø³ØªØ­ÙˆØ§Ø°', 'Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ø¹Ù…Ù„ ÙˆØ§Ù„ØªÙˆØ¸ÙŠÙ',
    'Ø§Ù„ØªÙ‚Ø§Ø¶ÙŠ Ø§Ù„ØªØ¬Ø§Ø±ÙŠ', 'Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ø¹Ù‚Ø§Ø±Ø§Øª ÙˆØ§Ù„Ù…Ù„ÙƒÙŠØ©', 'Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ø¨Ù†ÙˆÙƒ ÙˆØ§Ù„ØªÙ…ÙˆÙŠÙ„',
    'Ø§Ù„Ù…Ù„ÙƒÙŠØ© Ø§Ù„ÙÙƒØ±ÙŠØ©', 'Ø§Ø³ØªÙØ³Ø§Ø± Ø¢Ø®Ø± / Ø¹Ø§Ù…'
  ] : [
    'Corporate & Commercial Law', 'Mergers & Acquisitions', 'Employment & Labour Law',
    'Commercial Litigation', 'Real Estate & Property Law', 'Banking & Finance Law',
    'Intellectual Property', 'Other / General Enquiry'
  ]);

  const offices = [
    {
      id: 'dubai',
      name: isZh ? "è¿ªæ‹œæ€»éƒ¨" : (isAr ? "Ø§Ù„Ù…Ù‚Ø± Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠ ÙÙŠ Ø¯Ø¨ÙŠ" : "Dubai HQ"),
      city: isZh ? "é˜¿è”é…‹è¿ªæ‹œ" : (isAr ? "Ø¯Ø¨ÙŠØŒ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª" : "Dubai, UAE"),
      address: isZh ? "é˜¿è”é…‹è¿ªæ‹œè°¢èµ«æ‰Žè€¶å¾·è·¯é˜¿å°”ç©†è¨2å·å¤§åŽ¦1602å®¤" : (isAr ? "Ø¨Ø±Ø¬ Ø§Ù„Ù…ÙˆØ³Ù‰ 2ØŒ Ø´Ø§Ø±Ø¹ Ø§Ù„Ø´ÙŠØ® Ø²Ø§ÙŠØ¯ØŒ Ø¯Ø¨ÙŠØŒ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª" : "Unit 1602, Al Moosa Tower 2, Sheikh Zayed Road, Dubai, UAE"),
      phone: "+971 4 299 6542",
      email: "info@lawgicalgroup.com",
      hours: isZh ? "å‘¨ä¸€è‡³å‘¨äº”: 9:00 AM â€“ 6:00 PM\nå‘¨å…­: 9:00 AM â€“ 1:00 PM" : (isAr ? "Ø§Ù„Ø¥Ø«Ù†ÙŠÙ† â€“ Ø§Ù„Ø¬Ù…Ø¹Ø©: 9:00 Øµ â€“ 6:00 Ù…\nØ§Ù„Ø³Ø¨Øª: 9:00 Øµ â€“ 1:00 Ù…" : "Mon â€“ Fri: 9:00 AM â€“ 6:00 PM\nSat: 9:00 AM â€“ 1:00 PM"),
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178652392705!2d55.2713788!3d25.2040582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a6d859d%3A0x8fc2e4c414902095!2sAl%20Moosa%20Tower%202!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae",
      coords: { x: 76, y: 36 }
    },
    {
      id: 'abudhabi',
      name: isZh ? "é˜¿å¸ƒæ‰Žæ¯”åŠžå…¬å®¤" : (isAr ? "Ù…ÙƒØªØ¨ Ø£Ø¨ÙˆØ¸Ø¨ÙŠ" : "Abu Dhabi Office"),
      city: isZh ? "é˜¿è”é…‹é˜¿å¸ƒæ‰Žæ¯”" : (isAr ? "Ø£Ø¨ÙˆØ¸Ø¨ÙŠØŒ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª" : "Abu Dhabi, UAE"),
      address: isZh ? "é˜¿è”é…‹é˜¿å¸ƒæ‰Žæ¯”çŽ›ä¸½äºšå²› ADGM å¹¿åœº Al Sila å¤§åŽ¦ 24 å±‚" : (isAr ? "Ø¨Ø±Ø¬ Ø§Ù„ØµÙÙ„Ø©ØŒ Ø§Ù„Ø·Ø§Ø¨Ù‚ 24ØŒ Ø³Ø§Ø­Ø© Ø³ÙˆÙ‚ Ø£Ø¨ÙˆØ¸Ø¨ÙŠ Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØŒ Ø¬Ø²ÙŠØ±Ø© Ø§Ù„Ù…Ø§Ø±ÙŠØ©ØŒ Ø£Ø¨ÙˆØ¸Ø¨ÙŠ" : "Al Sila Tower, Level 24, ADGM Square, Al Maryah Island, Abu Dhabi, UAE"),
      phone: "+971 2 444 8292",
      email: "abudhabi@lawgicalgroup.com",
      hours: isZh ? "å‘¨ä¸€è‡³å‘¨äº”: 9:00 AM â€“ 6:00 PM" : (isAr ? "Ø§Ù„Ø¥Ø«Ù†ÙŠÙ† â€“ Ø§Ù„Ø¬Ù…Ø¹Ø©: 9:00 Øµ â€“ 6:00 Ù…" : "Mon â€“ Fri: 9:00 AM â€“ 6:00 PM"),
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3630.9329767851177!2d54.3848777!3d24.5009101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e665efb58e6e9%3A0xe54e60156d68b655!2sAl%20Sila%20Tower!5e0!3m2!1sen!2sae!4v1700000000001!5m2!1sen!2sae",
      coords: { x: 69, y: 44 }
    },
    {
      id: 'riyadh',
      name: isZh ? "åˆ©é›…å¾—åŠžå…¬å®¤" : (isAr ? "Ù…ÙƒØªØ¨ Ø§Ù„Ø±ÙŠØ§Ø¶" : "Riyadh Office"),
      city: isZh ? "æ²™ç‰¹åˆ©é›…å¾—" : (isAr ? "Ø§Ù„Ø±ÙŠØ§Ø¶ØŒ Ø§Ù„Ø³Ø¹ÙˆØ¯ÙŠØ©" : "Riyadh, KSA"),
      address: isZh ? "æ²™ç‰¹é˜¿æ‹‰ä¼¯åˆ©é›…å¾—é˜¿åœæœæ‹‰å›½çŽ‹é‡‘èžåŒº (KAFD)" : (isAr ? "Ù…Ø±ÙƒØ² Ø§Ù„Ù…Ù„Ùƒ Ø¹Ø¨Ø¯ Ø§Ù„Ù„Ù‡ Ø§Ù„Ù…Ø§Ù„ÙŠ (ÙƒØ§ÙØ¯)ØŒ Ø§Ù„Ø±ÙŠØ§Ø¶ØŒ Ø§Ù„Ù…Ù…Ù„ÙƒØ© Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© Ø§Ù„Ø³Ø¹ÙˆØ¯ÙŠØ©" : "King Abdullah Financial District (KAFD), Riyadh, Saudi Arabia"),
      phone: "+966 11 800 2931",
      email: "riyadh@lawgicalgroup.com",
      hours: isZh ? "å‘¨æ—¥è‡³å‘¨å››: 9:00 AM â€“ 6:00 PM" : (isAr ? "Ø§Ù„Ø£Ø­Ø¯ â€“ Ø§Ù„Ø®Ù…ÙŠØ³: 9:00 Øµ â€“ 6:00 Ù…" : "Sun â€“ Thu: 9:00 AM â€“ 6:00 PM"),
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.25433282928!2d46.6385419!3d24.7611844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2eedcf6aa98dbd%3A0xd6891ebbe2947113!2sKing%20Abdullah%20Financial%20District!5e0!3m2!1sen!2ssa!4v1700000000002!5m2!1sen!2ssa",
      coords: { x: 28, y: 62 }
    }
  ];

  const currentOffice = offices[selectedIdx];

  // Generate a premium digital dot grid for the map background
  const gridDots = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 15; c++) {
      gridDots.push({ x: c * 35 + 15, y: r * 35 + 20 });
    }
  }

  return (
    <main className="bg-[var(--background)] text-[var(--text-primary)]">
      {/* Dark Header */}
      <section className="section bg-[var(--surface)] pt-32 pb-24 border-b border-[var(--color-border)]">
        <div className="container">
          <div style={{ maxWidth: 580 }}>
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6">{T.title}</h1>
            <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              {T.desc}
            </p>
          </div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="section bg-[var(--background)]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Form */}
            <div className="lg:col-span-7 bg-[var(--surface)] border border-[var(--color-border)] rounded-lg p-8 md:p-10">
              <h2 className="text-2xl font-heading font-bold text-[var(--text-primary)] mb-2">{T.formHeader}</h2>
              <p className="text-xs text-[var(--text-secondary)] mb-8">{T.formDesc}</p>
              {submitted ? (
                <div className="text-center py-16">
                  <div className="text-brand-gold text-5xl mb-6">âœ“</div>
                  <h3 className="text-2xl font-heading font-bold text-[var(--text-primary)] mb-2">{T.successHeader}</h3>
                  <p className="text-[var(--text-secondary)] text-sm">{T.successDesc}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-body font-bold text-[var(--text-secondary)] uppercase tracking-wider" htmlFor="cf-name">{T.labelName}</label>
                      <input id="cf-name" className="form-input bg-[var(--background)]/60 border border-[var(--color-border)] rounded-lg p-3 text-[var(--text-primary)] focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all" type="text" required placeholder={T.placeholderName} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-body font-bold text-[var(--text-secondary)] uppercase tracking-wider" htmlFor="cf-email">{T.labelEmail}</label>
                      <input id="cf-email" className="form-input bg-[var(--background)]/60 border border-[var(--color-border)] rounded-lg p-3 text-[var(--text-primary)] focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all" type="email" required placeholder="you@company.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-body font-bold text-[var(--text-secondary)] uppercase tracking-wider" htmlFor="cf-phone">{T.labelPhone}</label>
                      <input id="cf-phone" className="form-input bg-[var(--background)]/60 border border-[var(--color-border)] rounded-lg p-3 text-[var(--text-primary)] focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all" type="tel" placeholder="+971 XX XXX XXXX" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                    </div>
                  </div>
                  
                  {/* Segmented Chips for practice selection */}
                  <div className="flex flex-col gap-3 mb-6">
                    <label className="text-[10px] font-body font-bold text-[var(--text-secondary)] uppercase tracking-wider">{T.labelPractice}</label>
                    <div className="flex flex-wrap gap-2">
                      {practices.map(p => {
                        const isActive = form.practice === p;
                        return (
                          <button
                            key={p}
                            type="button"
                            className={`segmented-chip ${isActive ? 'active' : ''}`}
                            onClick={() => setForm(f => ({ ...f, practice: p }))}
                          >
                            {p}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 mb-6">
                    <label className="text-[10px] font-body font-bold text-[var(--text-secondary)] uppercase tracking-wider" htmlFor="cf-message">{T.labelMessage}</label>
                    <textarea id="cf-message" className="form-input bg-[var(--background)]/60 border border-[var(--color-border)] rounded-lg p-3 text-[var(--text-primary)] focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all h-32" required placeholder={T.placeholderMessage} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy w-full py-3 text-xs font-bold uppercase tracking-wider">
                    {T.submitBtn}
                  </button>
                  <p className="text-[10.5px] text-[var(--text-secondary)] text-center mt-3">
                    {T.disclaimer}
                  </p>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div>
                <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-4">{T.officeHeader}</span>
                <div className="flex flex-col gap-6">
                  {[
                    { icon: 'ðŸ“', label: T.labelAddress, value: T.dubaiAddressVal },
                    { icon: 'ðŸ“ž', label: T.labelPhoneShort, value: '+971 4 299 6542' },
                    { icon: 'âœ‰', label: T.labelEmailShort, value: 'info@lawgicalgroup.com' },
                    { icon: 'â°', label: T.labelHours, value: T.dubaiHoursVal },
                  ].map(item => (
                    <div key={item.label} className="flex gap-4 items-start">
                      <span className="text-xl text-brand-gold">{item.icon}</span>
                      <div>
                        <div className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-wider mb-1">{item.label}</div>
                        <div className="text-sm text-[var(--text-secondary)] leading-relaxed" style={{ whiteSpace: 'pre-line' }}>{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map Preview */}
              <div className="h-56 bg-[var(--surface)] border border-[var(--color-border)] rounded-lg overflow-hidden relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178652392705!2d55.2713788!3d25.2040582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a6d859d%3A0x8fc2e4c414902095!2sAl%20Moosa%20Tower%202!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title={T.dubaiMapTitle}
                ></iframe>
              </div>
            </div>

            {/* GCC Interactive Map Section */}
            <div className="lg:col-span-12 mt-12 border-t border-[var(--color-border)] pt-12">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
                {T.presenceEyebrow}
              </span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--text-primary)] mb-8">
                {T.presenceTitle}
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* SVG GCC map */}
                <div className="lg:col-span-6 min-h-[320px] bg-[var(--surface)] border border-[var(--color-border)] rounded-lg relative overflow-hidden flex items-center justify-center p-6">
                  <div className="absolute inset-0 opacity-5" style={{
                    backgroundImage: 'radial-gradient(var(--color-accent) 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }}></div>
                  
                  <svg viewBox="0 0 500 300" className="w-full h-full opacity-35 pointer-events-none">
                    <path d="M 140,192 Q 250,150 350,138 Q 425,120 390,108" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="4,4" />
                    {gridDots.map((dot, i) => {
                      // rough mask for arabian peninsula shape to look very high-end and designer
                      const isLand = (dot.x > 80 && dot.x < 420 && dot.y > 60 && dot.y < 240);
                      if (!isLand) return null;
                      return (
                        <circle key={i} cx={dot.x} cy={dot.y} r="2" fill="var(--color-accent)" opacity="0.35" />
                      );
                    })}
                  </svg>
                  
                  {offices.map((office, idx) => {
                    const isSelected = selectedIdx === idx;
                    return (
                      <button
                        key={office.id}
                        type="button"
                        className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-30"
                        style={{ left: `${office.coords.x}%`, top: `${office.coords.y}%` }}
                        onClick={() => setSelectedIdx(idx)}
                      >
                        <span className="relative flex h-6 w-6">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75 ${isSelected ? 'scale-150' : 'scale-90 opacity-20'}`}></span>
                          <span className={`relative inline-flex rounded-full h-6 w-6 border border-white/20 items-center justify-center transition-all ${isSelected ? 'bg-brand-gold text-brand-navy shadow-lg' : 'bg-[var(--surface)] text-brand-gold hover:bg-brand-gold/15'}`}>
                            <span className="text-[10px]">ðŸ“</span>
                          </span>
                        </span>
                        <span className={`absolute top-7 left-1/2 -translate-x-1/2 bg-[var(--surface)] border border-[var(--color-border)] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-lg whitespace-nowrap transition-opacity text-[var(--text-primary)] ${isSelected ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}>
                          {office.city}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Office Details + Map Frame */}
                <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                  <div className="bg-[var(--surface)] border border-[var(--color-border)] rounded-lg p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-body font-bold text-brand-gold uppercase tracking-widest block mb-1">{currentOffice.city}</span>
                      <h3 className="text-xl font-heading font-bold text-[var(--text-primary)] mb-4">{currentOffice.name}</h3>
                      
                      <div className="flex flex-col gap-3 text-xs text-[var(--text-secondary)]">
                        <div>
                          <strong className="text-[var(--text-primary)] block mb-0.5">{T.labelAddress}</strong>
                          <span className="leading-relaxed">{currentOffice.address}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <strong className="text-[var(--text-primary)] block mb-0.5">{T.labelPhoneShort}</strong>
                            <span>{currentOffice.phone}</span>
                          </div>
                          <div>
                            <strong className="text-[var(--text-primary)] block mb-0.5">{T.labelEmailShort}</strong>
                            <span>{currentOffice.email}</span>
                          </div>
                        </div>
                        <div>
                          <strong className="text-[var(--text-primary)] block mb-0.5">{T.labelHours}</strong>
                          <span style={{ whiteSpace: 'pre-line' }}>{currentOffice.hours}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="h-44 bg-[var(--surface)] border border-[var(--color-border)] rounded-lg overflow-hidden relative">
                    <iframe
                      key={currentOffice.id}
                      src={currentOffice.mapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={currentOffice.name}
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}

export default function ClientsPage({ onNav, lang }) {
  const [playingCardId, setPlayingCardId] = useState(null);
  const [immersionProgress, setImmersionProgress] = useState(0);
  const immersionRef = useRef(null);
  
  const [hoveredLogo, setHoveredLogo] = useState(null);

  const trackerSections = [
    { id: 'clients-hero', labelEn: 'Immersion Hero', labelAr: 'Ù…Ù‚Ø¯Ù…Ø© Ø§Ù„ØºÙ…Ø±' },
    { id: 'client-universe', labelEn: 'Client Universe', labelAr: 'Ø¹Ø§Ù„Ù… Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡' },
    { id: 'clients-mosaic', labelEn: 'Media Showcase', labelAr: 'Ù…Ø¹Ø±Ø¶ Ø§Ù„ÙÙŠØ¯ÙŠÙˆÙ‡Ø§Øª' },
    { id: 'clients-trust', labelEn: 'Trust Metrics', labelAr: 'Ù…Ø¤Ø´Ø±Ø§Øª Ø§Ù„Ø«Ù‚Ø©' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!immersionRef.current) return;
      const rect = immersionRef.current.getBoundingClientRect();
      const containerHeight = rect.height;
      const viewportHeight = window.innerHeight;
      const scrolled = -rect.top;
      const maxScroll = containerHeight - viewportHeight;
      if (maxScroll <= 0) return;
      let p = scrolled / maxScroll;
      p = Math.max(0, Math.min(1, p));
      setImmersionProgress(p);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  const quoteOpacity = Math.max(0, 1 - immersionProgress / 0.45);
  const videoOpacity = Math.min(1, Math.max(0, (immersionProgress - 0.2) / 0.4));
  const videoScale = 0.8 + Math.min(0.2, Math.max(0, (immersionProgress - 0.3) / 0.45) * 0.44);

  return (
    <main className="bg-[var(--color-bg)] text-[var(--color-text)] relative">
      <PageScrollTracker sections={trackerSections} lang={lang} />

      <section className="immersion-container" ref={immersionRef} id="clients-hero">
        <div className="immersion-sticky">
          <div className="immersion-quote-wrapper" style={{ opacity: quoteOpacity, transform: `scale(${1 - immersionProgress * 0.15})` }}>
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-4">
              {isAr ? 'Ø¹Ù„Ø§Ù‚Ø§Øª Ø§Ù„Ø«Ù‚Ø©' : 'SHIELD OF TRUST'}
            </span>
            <blockquote className="immersion-quote-text shield-quote">
              {isAr 
                ? 'â€œØ§Ù„Ø«Ù‚Ø© Ù„Ø§ ØªÙÙ…Ù†Ø­ Ø¨Ù„ ØªÙØ¨Ù†Ù‰ Ø¨Ø§Ù„Ø¥Ù†Ø¬Ø§Ø² ÙˆØ§Ù„Ø§Ù„ØªØ²Ø§Ù… Ø§Ù„Ù…Ø·Ù„Ù‚â€'
                : 'â€œTrust is not granted; it is built through relentless commitment and measurable outcomes.â€'}
            </blockquote>
            <cite className="immersion-quote-author text-brand-gold">{isAr ? 'Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„' : 'Lawgical Group'}</cite>
          </div>

          <div 
            className="immersion-video-card-wrap" 
            style={{ 
              opacity: videoOpacity, 
              transform: `scale(${videoScale})` 
            }}
          >
            <InlineVideoCard
              key="hero-c1"
              cardId="hero-c1"
              video={CLIENT_STORIES_VIDEOS[0]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={true}
              lang={lang}
            />
          </div>
        </div>
      </section>

      {/* Editorial commitment intro */}
      <section className="section bg-[var(--color-bg-surface)] border-b border-[var(--color-border)]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
                {isAr ? 'Ø§Ù„Ø±ÙŠØ§Ø¯Ø© ÙˆØ§Ù„Ø§Ù„ØªØ²Ø§Ù…' : 'COMMITMENT TO EXCELLENCE'}
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--color-text)] mb-6">
                {isAr ? 'Ù…Ø³ØªØ´Ø§Ø±ÙƒÙ… Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ Ø§Ù„Ù…ÙˆØ«ÙˆÙ‚ Ø¹Ø¨Ø± Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª ÙˆØ§Ù„Ø®Ù„ÙŠØ¬' : 'Your Legal Shield Across the UAE and GCC'}
              </h2>
              <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-6">
                {isAr
                  ? 'Ø¹Ù„Ù‰ Ù…Ø¯Ù‰ Ø¹Ù‚Ø¯ÙŠÙ† Ù…Ù† Ø§Ù„Ø²Ù…Ø§Ù†ØŒ Ù…Ø«Ù„Ù†Ø§ ÙƒØ¨Ø±Ù‰ Ø§Ù„Ø´Ø±ÙƒØ§Øª ÙˆØ§Ù„ÙƒÙŠØ§Ù†Ø§Øª Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ© ÙÙŠ Ø¯ÙˆÙ„Ø© Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© Ø§Ù„Ù…ØªØ­Ø¯Ø©. Ù†Ø­Ù† Ù„Ø§ Ù†Ù‚Ø¯Ù… Ø§Ù„Ù…Ø´ÙˆØ±Ø© Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© ÙØ­Ø³Ø¨ØŒ Ø¨Ù„ Ù†Ø­Ø±Øµ Ø¹Ù„Ù‰ Ø¯Ù…Ø¬ Ø­Ù„ÙˆÙ„Ù†Ø§ Ø¨Ø§Ù„Ø£Ù‡Ø¯Ø§Ù Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ© Ù„Ø¹Ù…Ù„Ø§Ø¦Ù†Ø§.'
                  : 'For over two decades, we have represented corporate bodies and entrepreneurs. We align legal parameters with commercial goals, ensuring that your enterprise operates progressively and securely.'}
              </p>
              <button className="btn btn-outline-white border-[var(--color-border)] text-[var(--color-text)] hover:text-brand-gold px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('contact')}>
                {isAr ? 'ØªÙˆØ§ØµÙ„ Ù…Ø¹Ù†Ø§' : 'Get in Touch'}
              </button>
            </div>
            <div className="border border-[var(--color-border)] bg-[var(--color-bg-card)] p-8 rounded-lg">
              <span className="text-brand-gold font-serif text-6xl opacity-30 select-none block h-6">â€œ</span>
              <p className="font-heading italic text-sm md:text-base leading-relaxed text-[var(--color-text)] mt-4 mb-6">
                {isAr
                  ? 'Ø³Ø§Ø¹Ø¯Ù†Ø§ ÙØ±ÙŠÙ‚ ØªØ­ØµÙŠÙ„ Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ ÙÙŠ Ø§Ø³ØªØ±Ø¯Ø§Ø¯ Ù…Ø¯ÙÙˆØ¹Ø§ØªÙ†Ø§ Ø§Ù„Ù…ØªØ£Ø®Ø±Ø© Ø§Ù„Ø·ÙˆÙŠÙ„Ø© ÙˆØ§Ù„ØªÙŠ Ø¨Ø¯Øª Ù…Ø³ØªØ­ÙŠÙ„Ø© Ø¨Ø§Ù„Ù†Ø³Ø¨Ø© Ù„Ù†Ø§. Ø§Ù„ØªØ²Ø§Ù… Ù…Ø°Ù‡Ù„ ÙˆÙ†Ø²Ø§Ù‡Ø© ÙƒØ§Ù…Ù„Ø©.'
                  : 'Lawgical collection team has helped us in recovery of our long overdue payments which seemed impossible to us. Commendable integrity.'}
              </p>
              <div className="text-xs font-body font-bold text-brand-gold uppercase tracking-wider">Nikhat Badami</div>
              <div className="text-[10px] text-[var(--color-text-muted)] mt-1">{isAr ? 'Ø§Ù„Ù…Ø¯ÙŠØ± Ø§Ù„Ù…Ø§Ù„ÙŠ' : 'Finance Director'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT LOGO SHOWCASE SECTION */}
      <section className="section bg-[var(--color-bg)] border-b border-[var(--color-border)]" id="client-universe">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12 fade-in">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
              {isAr ? 'Ø´Ø±ÙƒØ§Ø¡ Ø§Ù„Ù†Ø¬Ø§Ø­' : 'CLIENTS'}
            </span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)]">
              {isAr ? 'Ø¹Ø§Ù„Ù… ØªÙØ§Ø¹Ù„ÙŠ Ù„Ø´Ø±ÙƒØ§Ø¦Ù†Ø§ Ø§Ù„ØªØ¬Ø§Ø±ÙŠÙŠÙ†' : 'Corporate Partner Ecosystem'}
            </h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>

          <div className="flex flex-col gap-6 w-full">
            {/* Row 1 -> Left */}
            <div className="logo-marquee-row">
              <div className="logo-marquee-track-left">
                {LOGO_ROW1.concat(LOGO_ROW1).map((client, idx) => (
                  <div key={`${client.id}-r1-${idx}`} className="logo-showcase-item">
                    <img src={client.path} alt={client.name} className="logo-showcase-img" />
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 -> Right */}
            <div className="logo-marquee-row">
              <div className="logo-marquee-track-right">
                {LOGO_ROW2.concat(LOGO_ROW2).map((client, idx) => (
                  <div key={`${client.id}-r2-${idx}`} className="logo-showcase-item">
                    <img src={client.path} alt={client.name} className="logo-showcase-img" />
                  </div>
                ))}
              </div>
            </div>

            {/* Row 3 -> Left */}
            <div className="logo-marquee-row">
              <div className="logo-marquee-track-left">
                {LOGO_ROW3.concat(LOGO_ROW3).map((client, idx) => (
                  <div key={`${client.id}-r3-${idx}`} className="logo-showcase-item">
                    <img src={client.path} alt={client.name} className="logo-showcase-img" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MEDIA BRAND SHOWCASE (VIDEO MOSAIC) */}
      <section className="section bg-[var(--color-bg-surface)] border-b border-[var(--color-border)]" id="clients-mosaic">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16 fade-in">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
              {isAr ? 'Ø§Ù„Ø£Ø±Ø´ÙŠÙ Ø§Ù„Ù…Ø±Ø¦ÙŠ' : 'MEDIA BRAND SHOWCASE'}
            </span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)]">
              {isAr ? 'Ø´ÙˆØ§Ù‡Ø¯ Ø§Ù„Ù†Ø¬Ø§Ø­ ÙˆØ§Ù„Ø±ÙŠØ§Ø¯Ø© ÙÙŠ Ø§Ù„Ù…Ø­Ø§ÙƒÙ… ÙˆØ§Ù„Ø­Ù„ÙˆÙ„ Ø§Ù„ÙˆØ¯ÙŠØ©' : 'Lawgical in Action: Client Testimonials'}
            </h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>

          <div className="video-mosaic-grid">
            {/* Card 1: Large Featured Card */}
            <InlineVideoCard
              key="mosaic-c1"
              cardId="mosaic-c1"
              video={CLIENT_STORIES_VIDEOS[0]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={true}
              className="col-span-12 md:col-span-8 fade-in"
              lang={lang}
            />

            {/* Card 2: Medium Card */}
            <InlineVideoCard
              key="mosaic-c2"
              cardId="mosaic-c2"
              video={CLIENT_STORIES_VIDEOS[1]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={false}
              className="col-span-12 md:col-span-4 fade-in"
              lang={lang}
            />

            {/* Card 3: Small Card */}
            <InlineVideoCard
              key="mosaic-c3"
              cardId="mosaic-c3"
              video={CLIENT_STORIES_VIDEOS[2]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={false}
              className="col-span-12 md:col-span-4 fade-in"
              lang={lang}
            />

            {/* Card 4: Small Card */}
            <InlineVideoCard
              key="mosaic-c4"
              cardId="mosaic-c4"
              video={CLIENT_STORIES_VIDEOS[3]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={false}
              className="col-span-12 md:col-span-4 fade-in"
              lang={lang}
            />

            {/* Card 5: Small Card */}
            <InlineVideoCard
              key="mosaic-c5"
              cardId="mosaic-c5"
              video={CLIENT_STORIES_VIDEOS[4]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={false}
              className="col-span-12 md:col-span-4 fade-in"
              lang={lang}
            />
          </div>
        </div>
      </section>

      {/* TRUST METRICS SECTION */}
      <section className="section bg-[var(--color-bg)]" id="clients-trust">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="stat-item fade-in">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="98%" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isAr ? 'Ù†Ø³Ø¨Ø© Ø§Ù„Ù†Ø¬Ø§Ø­ Ø§Ù„Ø¥Ø¬Ù…Ø§Ù„ÙŠØ©' : 'Total Success Rate'}</div>
            </div>
            <div className="stat-item fade-in">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="200+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isAr ? 'Ø¹Ù…Ù„Ø§Ø¡ Ø§Ù„Ø´Ø±ÙƒØ§Øª Ø§Ù„Ù†Ø´Ø·ÙŠÙ†' : 'Active Corporate Clients'}</div>
            </div>
            <div className="stat-item fade-in">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="20+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isAr ? 'Ø¹Ù‚ÙˆØ¯ Ù…Ù† Ø§Ù„Ø®Ø¨Ø±Ø© Ø¨Ø§Ù„Ø¯ÙˆÙ„Ø©' : 'Years of UAE Advocacy'}</div>
            </div>
            <div className="stat-item fade-in">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="130+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isAr ? 'Ø¯ÙˆÙ„Ø© Ù…Ù…Ø«Ù„Ø© Ø¨Ø§Ù„Ø´Ø¨ÙƒØ©' : 'Global Desks Represented'}</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function SustainabilityNetwork() {
  const [hovered, setHovered] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMouse({ x, y });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setMouse({ x: 0, y: 0 });
  };

  const nodes = [
    { x: 150, y: 150, r: 8, label: 'UN SDGs', shift: 3 },
    { x: 70, y: 70, r: 5, label: 'Gender Equality', shift: 8 },
    { x: 230, y: 80, r: 5, label: 'Climate Action', shift: 6 },
    { x: 60, y: 220, r: 5, label: 'Quality Education', shift: 7 },
    { x: 240, y: 230, r: 5, label: 'Decent Work', shift: 5 },
    { x: 150, y: 40, r: 5, label: 'Partnerships', shift: 9 }
  ];

  const connections = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 5], [5, 2], [2, 4], [4, 3], [3, 1]
  ];

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="w-full aspect-square bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-lg relative overflow-hidden flex items-center justify-center"
      style={{ cursor: 'pointer' }}
    >
      <svg viewBox="0 0 300 300" className="w-[85%] h-[85%]">
        {connections.map(([from, to], idx) => {
          const fromNode = nodes[from];
          const toNode = nodes[to];
          const x1 = fromNode.x + mouse.x * fromNode.shift;
          const y1 = fromNode.y + mouse.y * fromNode.shift;
          const x2 = toNode.x + mouse.x * toNode.shift;
          const y2 = toNode.y + mouse.y * toNode.shift;
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={hovered ? 'var(--color-accent)' : 'var(--color-border)'}
              strokeWidth={hovered ? 1.5 : 1}
              className="transition-colors duration-300"
              style={{
                filter: hovered ? 'drop-shadow(0 0 4px var(--color-accent))' : 'none'
              }}
            />
          );
        })}

        {nodes.map((node, idx) => {
          const x = node.x + mouse.x * node.shift;
          const y = node.y + mouse.y * node.shift;
          return (
            <g key={idx}>
              <circle
                cx={x}
                cy={y}
                r={node.r}
                fill={idx === 0 ? 'var(--color-accent)' : 'var(--color-bg)'}
                stroke="var(--color-accent)"
                strokeWidth={1.5}
                className="transition-all duration-300"
                style={{
                  filter: hovered ? 'drop-shadow(0 0 6px var(--color-accent))' : 'none'
                }}
              />
              {hovered && (
                <text
                  x={x}
                  y={y - 10}
                  textAnchor="middle"
                  fill="var(--color-accent)"
                  fontSize="7"
                  fontWeight="bold"
                  letterSpacing="0.05em"
                  className="font-body transition-all duration-300"
                >
                  {node.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function CSRPage({ lang }) {
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';
  
  // Timeline Stages
  const [activeStage, setActiveStage] = useState('education');
  
  // Inline Video state
  const [playingCardId, setPlayingCardId] = useState(null);
  
  // Scroll reveal visibility trigger
  const [csrStoryVisible, setCsrStoryVisible] = useState(false);
  const csrStoryRef = useRef(null);

  const trackerSections = [
    { id: 'csr-impact', labelEn: 'Lawgical Impact', labelAr: 'Ù…Ø¨Ø§Ø¯Ø±Ø§Øª Ø§Ù„Ø£Ø«Ø±' },
    { id: 'csr-chapters', labelEn: 'Chapters Gallery', labelAr: 'Ù…Ø¹Ø±Ø¶ Ø§Ù„Ù…Ø¨Ø§Ø¯Ø±Ø§Øª' },
    { id: 'csr-unsdg', labelEn: 'UN Social Goals', labelAr: 'Ø£Ù‡Ø¯Ø§Ù Ø§Ù„ØªÙ†Ù…ÙŠØ© Ø§Ù„Ù…Ø³ØªØ¯Ø§Ù…Ø©' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setCsrStoryVisible(true);
      }
    }, { threshold: 0.1 });
    if (csrStoryRef.current) {
      observer.observe(csrStoryRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const timelineStages = [
    {
      id: 'education',
      titleEn: 'Education Support',
      titleAr: 'Ø¯Ø¹Ù… Ø§Ù„ØªØ¹Ù„ÙŠÙ… ÙˆØ§Ù„Ù…Ù†Ø­',
      titleZh: 'æ•™è‚²æ”¯æŒ',
      descEn: 'Funding legal academic scholarships and distributing educational reference books for local UAE schools.',
      descAr: 'ØªÙ…ÙˆÙŠÙ„ Ø§Ù„Ù…Ù†Ø­ Ø§Ù„Ø¯Ø±Ø§Ø³ÙŠØ© Ø§Ù„Ø£ÙƒØ§Ø¯ÙŠÙ…ÙŠØ© Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© ÙˆØªÙˆÙÙŠØ± Ø§Ù„Ù…Ø±Ø§Ø¬Ø¹ Ø§Ù„ØªØ¹Ù„ÙŠÙ…ÙŠØ© Ù„Ø·Ù„Ø§Ø¨ Ø§Ù„Ù…Ø¯Ø§Ø±Ø³ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§ØªÙŠØ©.',
      descZh: 'èµ„åŠ©æ³•å¾‹å­¦æœ¯å¥–å­¦é‡‘ï¼Œå¹¶ä¸ºé˜¿è”é…‹æœ¬åœ°å­¦æ ¡åˆ†å‘æ•™è‚²å‚è€ƒä¹¦ç±ã€‚'
    },
    {
      id: 'awareness',
      titleEn: 'Legal Awareness',
      titleAr: 'Ø§Ù„ØªØ«Ù‚ÙŠÙ ÙˆØ§Ù„ØªÙˆØ¹ÙŠØ© Ø§Ù„Ø¹Ø§Ù…Ø©',
      titleZh: 'æ³•å¾‹æ™®åŠ',
      descEn: 'Publishing free digital guidebooks and holding community legal education seminars on UAE civil codes.',
      descAr: 'Ù†Ø´Ø± ÙƒØªÙŠØ¨Ø§Øª Ø§Ù„ØªÙˆØ¹ÙŠØ© Ø§Ù„Ø±Ù‚Ù…ÙŠØ© ÙˆØªÙ†Ø¸ÙŠÙ… Ø§Ù„Ù†Ø¯ÙˆØ§Øª Ø§Ù„Ø¹Ø§Ù…Ø© Ù„Ø´Ø±Ø­ Ø§Ù„Ø­Ù‚ÙˆÙ‚ ÙˆØ§Ù„ÙˆØ§Ø¬Ø¨Ø§Øª Ø¨Ù…ÙˆØ¬Ø¨ Ø§Ù„Ù‚ÙˆØ§Ù†ÙŠÙ† Ø§Ù„Ù…Ø¯Ù†ÙŠØ©.',
      descZh: 'å‘å¸ƒå…è´¹çš„æ•°å­—æŒ‡å—ï¼Œå¹¶ä¸¾åŠžå…³äºŽé˜¿è”é…‹æ°‘æ³•å…¸çš„ç¤¾åŒºæ³•å¾‹æ•™è‚²ç ”è®¨ä¼šã€‚'
    },
    {
      id: 'support',
      titleEn: 'Community Support',
      titleAr: 'Ø§Ù„Ø±Ø¹Ø§ÙŠØ© ÙˆØ§Ù„Ø¯Ø¹Ù… Ø§Ù„Ù…Ø¬ØªÙ…Ø¹ÙŠ',
      titleZh: 'ç¤¾åŒºæ´åŠ©',
      descEn: 'Providing pro bono legal representation in landlord disputes, labor claims, and family status affairs.',
      descAr: 'ØªÙ‚Ø¯ÙŠÙ… ØªÙ…Ø«ÙŠÙ„ Ù‚Ø§Ù†ÙˆÙ†ÙŠ Ù…Ø¬Ø§Ù†ÙŠ (Ø¨Ø¯ÙˆÙ† Ø£Ø¬Ø±) Ù„Ù„Ø£ÙØ±Ø§Ø¯ ÙˆØ§Ù„Ø¹Ù…Ø§Ù„ ÙÙŠ Ù‚Ø¶Ø§ÙŠØ§ Ø§Ù„Ø¥ÙŠØ¬Ø§Ø± ÙˆÙ…Ù†Ø§Ø²Ø¹Ø§Øª Ø§Ù„Ø¹Ù…Ù„ ÙˆØ§Ù„Ø£Ø­ÙˆØ§Ù„ Ø§Ù„Ø´Ø®ØµÙŠØ©.',
      descZh: 'åœ¨æˆ¿å±‹ç§Ÿèµçº çº·ã€åŠ³åŠ¨ç´¢èµ”å’Œå®¶åº­èº«ä»½äº‹åŠ¡ä¸­æä¾›å…¬ç›Šæ€§æ³•å¾‹ä»£ç†ã€‚'
    },
    {
      id: 'collaboration',
      titleEn: 'International Collaboration',
      titleAr: 'Ø§Ù„Ø´Ø±Ø§ÙƒØ© Ø§Ù„Ø¯ÙˆÙ„ÙŠØ© ÙˆØ§Ù„ØªÙƒØ§Ù…Ù„',
      titleZh: 'å›½é™…åˆä½œ',
      descEn: 'Aligning corporate practices with UN sustainability frameworks and cooperating with international legal aid bodies.',
      descAr: 'Ù…ÙˆØ§Ø¡Ù…Ø© Ø§Ù„Ø³ÙŠØ§Ø³Ø§Øª Ù…Ø¹ Ø£Ù‡Ø¯Ø§Ù Ø§Ù„ØªÙ†Ù…ÙŠØ© Ø§Ù„Ù…Ø³ØªØ¯Ø§Ù…Ø© Ù„Ù„Ø£Ù…Ù… Ø§Ù„Ù…ØªØ­Ø¯Ø© ÙˆØ§Ù„ØªØ¹Ø§ÙˆÙ† Ù…Ø¹ Ø¬Ù…Ø¹ÙŠØ§Øª Ø§Ù„Ù…Ø³Ø§Ø¹Ø¯Ø© Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ©.',
      descZh: 'å°†å…¬å¸ä¸šåŠ¡å®žè·µä¸Žè”åˆå›½å¯æŒç»­å‘å±•æ¡†æž¶ç›¸å¯¹æŽ¥ï¼Œå¹¶ä¸Žå›½é™…æ³•å¾‹æ´åŠ©æœºæž„å¼€å±•åˆä½œã€‚'
    }
  ];

  const floatingCards = [
    { 
      titleEn: 'Scholarships', 
      titleAr: 'Ø§Ù„Ù…Ù†Ø­ Ø§Ù„Ø¯Ø±Ø§Ø³ÙŠØ©', 
      titleZh: 'å­¦æœ¯å¥–å­¦é‡‘',
      descEn: 'Annual funding for law school candidates.', 
      descAr: 'Ø¯Ø¹Ù… Ø³Ù†ÙˆÙŠ Ù„Ù„Ø­Ù‚ÙˆÙ‚ÙŠÙŠÙ† Ø§Ù„ØµØ§Ø¹Ø¯ÙŠÙ†.',
      descZh: 'ä¸ºæ°å‡ºæ³•å­¦å­¦å­æä¾›å¹´åº¦å¥–å­¦é‡‘èµ„åŠ©ã€‚',
      image: '/images/insights/corporate_law.png'
    },
    { 
      titleEn: 'Women Empowerment', 
      titleAr: 'ØªÙ…ÙƒÙŠÙ† Ø§Ù„Ù…Ø±Ø£Ø©', 
      titleZh: 'å¥³æ€§èµ‹æƒ',
      descEn: 'Fostering leadership paths for women.', 
      descAr: 'ØªØ¹Ø²ÙŠØ² ÙˆØªØ·ÙˆÙŠØ± Ø§Ù„ÙƒÙØ§Ø¡Ø§Øª Ø§Ù„Ù‚ÙŠØ§Ø¯ÙŠØ© Ø§Ù„Ù†Ø³Ø§Ø¦ÙŠØ©.',
      descZh: 'åŠ©åŠ›å¥³æ€§èŒä¸šæˆé•¿ï¼Œæ‹“å®½ç®¡ç†ä¸Žé¢†å¯¼åŠ›è·¯å¾„ã€‚',
      image: '/images/insights/employment.png'
    },
    { 
      titleEn: 'Legal Education', 
      titleAr: 'Ø§Ù„ØªØ¹Ù„ÙŠÙ… Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ', 
      titleZh: 'æ³•å¾‹æ™®åŠ',
      descEn: 'Public seminars and digital guidebooks.', 
      descAr: 'Ù†Ø¯ÙˆØ§Øª Ø¹Ø§Ù…Ø© ÙˆÙƒØªÙŠØ¨Ø§Øª Ø­Ù‚ÙˆÙ‚ÙŠØ© Ù…Ø¬Ø§Ù†ÙŠØ©.',
      descZh: 'ä¸¾åŠžå…¬å…±æ³•å¾‹ç§‘æ™®ç ”è®¨ä¼šï¼Œå‘å¸ƒæ•°å­—åŒ–æ™®æ³•æ‰‹å†Œã€‚',
      image: '/images/insights/regulatory.png'
    },
    { 
      titleEn: 'Community Welfare', 
      titleAr: 'Ø§Ù„Ø±Ø¹Ø§ÙŠØ© Ø§Ù„Ù…Ø¬ØªÙ…Ø¹ÙŠØ©', 
      titleZh: 'ç¤¾åŒºç¦åˆ©',
      descEn: 'Pro bono family and labor disputes.', 
      descAr: 'ØªÙ…Ø«ÙŠÙ„ ÙˆØ¯ÙŠ ÙˆÙ‚Ø¶Ø§Ø¦ÙŠ Ù…Ø¬Ø§Ù†ÙŠ Ù„Ù„Ø¹Ù…Ø§Ù„ ÙˆØ§Ù„Ø£Ø³Ø±.',
      descZh: 'ä¸ºå®¶åº­åŠ³åŠ¡çº çº·åŠå›°éš¾ç¾¤ä¼—æä¾›å…¬ç›Šä»£ç†ã€‚',
      image: '/images/insights/arbitration.png'
    },
    { 
      titleEn: 'UN Sustainability', 
      titleAr: 'Ø§Ù„Ø¨ÙŠØ¦Ø© Ø§Ù„Ù…Ø³ØªØ¯Ø§Ù…Ø©', 
      titleZh: 'è”åˆå›½å¯æŒç»­å‘å±•',
      descEn: 'Eco-friendly paperless setups.', 
      descAr: 'ØªØ¹Ø²ÙŠØ² Ù…Ù…Ø§Ø±Ø³Ø§Øª Ø§Ù„Ø§Ø³ØªØ¯Ø§Ù…Ø© ÙˆØ§Ù„Ø¨ÙŠØ¦Ø© Ø§Ù„Ø®Ø¶Ø±Ø§Ø¡.',
      descZh: 'è·µè¡Œç»¿è‰²ä½Žç¢³ç†å¿µï¼Œæž„å»ºæ— çº¸åŒ–æ™ºèƒ½åŠžå…¬ç”Ÿæ€ã€‚',
      image: '/images/insights/real_estate.png'
    }
  ];

  // Include all CSR videos, including csr5, in their respective categories
  const philanthropyVideos = CSR_VIDEOS.filter(v => v.category === 'philanthropy');
  const sustainabilityVideos = CSR_VIDEOS.filter(v => v.category === 'sustainability');
  const empowermentVideos = CSR_VIDEOS.filter(v => v.category === 'empowerment');

  return (
    <main className="bg-[var(--color-bg)] text-[var(--color-text)] relative">
      <PageScrollTracker sections={trackerSections} lang={lang} />

      {/* Lawgical Impact Experience */}
      <section 
        ref={csrStoryRef}
        className={`section aurora-bg relative ${csrStoryVisible ? 'active' : ''}`} 
        id="csr-impact"
      >
        <div className="aurora-glow-1"></div>
        <div className="aurora-glow-2"></div>

        <div className="container relative z-10">
          {/* Headline (Sequential 1) */}
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-fade-up">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
              {isZh ? 'ç¤¾åŒºè¶³è¿¹ä¸Žç¤¾ä¼šè´£ä»»' : (isAr ? 'Ø§Ù„Ø¹Ø·Ø§Ø¡ ÙˆØ§Ù„Ø£Ø«Ø± Ø§Ù„Ù…Ø¬ØªÙ…Ø¹ÙŠ' : 'LAWGICAL IMPACT')}
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-text)] mb-4">
              {isZh ? 'çˆ±å¿ƒã€å…³æ€€ä¸Žå¸Œæœ›' : (isAr ? 'Ø§Ù„Ø­Ø¨ ÙˆØ§Ù„Ø±Ø¹Ø§ÙŠØ© ÙˆØ§Ù„Ø£Ù…Ù„' : 'Love, Care & Hope')}
            </h1>
            <p className="text-[var(--color-text-muted)] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              {isZh 
                ? 'ä»¥ä¸“ä¸šæ‰€é•¿æœåŠ¡ç¤¾ä¼šï¼Œè‡´åŠ›äºŽåœ¨é˜¿è”é…‹æœ¬åœ°ç¤¾åŒºå®žçŽ°åˆ‡å®žä¸”å¯è¡¡é‡çš„ç¤¾ä¼šæ•ˆç›Šã€‚'
                : (isAr ? 'ØªØ­ÙˆÙŠÙ„ Ø§Ù„Ø®Ø¨Ø±Ø© ÙˆØ§Ù„Ù…Ù…Ø§Ø±Ø³Ø© Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø¥Ù„Ù‰ Ù…Ø¨Ø§Ø¯Ø±Ø§Øª Ù…Ù„Ù…ÙˆØ³Ø© ÙˆØ°Ø§Øª Ø£Ø«Ø± Ø­Ù‚ÙŠÙ‚ÙŠ ÙÙŠ Ø§Ù„Ù…Ø¬ØªÙ…Ø¹ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§ØªÙŠ.' : 'Turning legal expertise into measurable community impact.')}
            </p>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-6"></div>
          </div>

          {/* Animated Counters (Sequential 2) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20 reveal-fade-up delay-100">
            <div className="stat-item text-center">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="250+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isZh ? 'å…¬ç›Šæ³•å¾‹æœåŠ¡æ—¶é•¿' : (isAr ? 'Ø³Ø§Ø¹Ø© Ø§Ø³ØªØ´Ø§Ø±Ø© Ù…Ø¬Ø§Ù†ÙŠØ©' : 'Pro Bono Hours')}</div>
            </div>
            <div className="stat-item text-center">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="120+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isZh ? 'æ‰¶åŠ©ç¤¾åŒºæ¡ˆä»¶æ•°' : (isAr ? 'Ù‚Ø¶ÙŠØ© Ù…Ø¬ØªÙ…Ø¹ÙŠØ© Ù…Ø¯Ø¹ÙˆÙ…Ø©' : 'Community Cases Supported')}</div>
            </div>
            <div className="stat-item text-center">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="18+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isZh ? 'åˆä½œä¼™ä¼´æœºæž„' : (isAr ? 'Ù…Ù†Ø¸Ù…Ø© Ø´Ø±ÙŠÙƒØ©' : 'Partner Organizations')}</div>
            </div>
            <div className="stat-item text-center">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="1000+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isZh ? 'å—ç›Šç¤¾åŒºç¾¤ä¼—' : (isAr ? 'Ø´Ø®Øµ Ù…Ø³ØªÙÙŠØ¯' : 'Lives Impacted')}</div>
            </div>
          </div>

          {/* Floating Impact Cards (Sequential 3) */}
          <div className="mb-20 reveal-fade-up delay-300">
            <h3 className="text-center font-heading text-lg font-bold text-brand-gold mb-10">
              {isZh ? 'ç¤¾ä¼šè´£ä»»æ ¸å¿ƒæ”¯æŸ±' : (isAr ? 'Ø±ÙƒØ§Ø¦Ø² Ù…Ø¨Ø§Ø¯Ø±Ø© Ø§Ù„Ø£Ø«Ø± Ø§Ù„Ù…Ø¬ØªÙ…Ø¹ÙŠ' : 'CSR Impact Pillars')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-6">
              {floatingCards.map((card, idx) => {
                const title = isZh ? card.titleZh : (isAr ? card.titleAr : card.titleEn);
                const desc = isZh ? card.descZh : (isAr ? card.descAr : card.descEn);
                return (
                  <div 
                    key={idx} 
                    className="csr-hover-card glass-card p-6 flex flex-col justify-between group overflow-hidden min-h-[185px] bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text)]"
                  >
                    {/* Background Image */}
                    <img src={card.image} alt="" className="csr-hover-card-bg" />
                    {/* Dark Overlay */}
                    <div className="csr-hover-card-overlay"></div>

                    <div className="relative z-10">
                      <span className="text-brand-gold text-xl mb-4 block">âœ¦</span>
                      <h4 className="text-sm font-heading font-bold text-[var(--color-text)] mb-2">
                        {title}
                      </h4>
                    </div>
                    <p className="relative z-10 text-[11px] text-[var(--color-text-muted)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-20 overflow-hidden mt-2">
                      {desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Horizontal Timeline (Sequential 4) */}
          <div className="reveal-fade-up delay-500">
            <h3 className="text-center font-heading text-lg font-bold text-brand-gold mb-10">
              {isZh ? 'ç¤¾ä¼šæ•ˆåº”å‘å±•åŽ†ç¨‹' : (isAr ? 'Ù…Ø³Ø§Ø± Ø§Ù„Ø¹Ø·Ø§Ø¡ ÙˆØ§Ù„Ø£Ø«Ø±' : 'Horizontal Impact Journey')}
            </h3>
            
            {/* Horizontal timeline bar */}
            <div className="relative flex justify-between items-center max-w-4xl mx-auto mb-10 px-4">
              <div className="absolute left-0 right-0 h-[2px] bg-white/10 z-0"></div>
              
              {timelineStages.map((stage) => {
                const isActive = activeStage === stage.id;
                return (
                  <button 
                    key={stage.id} 
                    className="relative z-10 flex flex-col items-center group focus:outline-none"
                    onClick={() => setActiveStage(stage.id)}
                    onMouseEnter={() => setActiveStage(stage.id)}
                  >
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-brand-gold border-brand-gold text-brand-navy scale-110 shadow-lg' : 'bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text-muted)] group-hover:border-brand-gold'}`}>
                      âœ¦
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider mt-2 transition-colors duration-300 ${isActive ? 'text-brand-gold' : 'text-[var(--color-text-muted)] group-hover:text-[var(--color-text)]'}`}>
                      {isZh 
                        ? (stage.id === 'education' ? 'æ•™è‚²' : stage.id === 'awareness' ? 'æ™®æ³•' : stage.id === 'support' ? 'æ´åŠ©' : 'åˆä½œ') 
                        : (isAr ? (stage.id === 'education' ? 'Ø§Ù„ØªØ¹Ù„ÙŠÙ…' : stage.id === 'awareness' ? 'Ø§Ù„ØªÙˆØ¹ÙŠØ©' : stage.id === 'support' ? 'Ø§Ù„Ø¯Ø¹Ù…' : 'Ø§Ù„ØªØ­Ø§Ù„Ù') : stage.id)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Stage content detail */}
            <div className="max-w-2xl mx-auto glass-card p-8 text-center min-h-[140px] bg-[var(--color-bg-card)] border border-brand-gold/20 flex flex-col justify-center">
              {timelineStages.map((stage) => {
                if (stage.id !== activeStage) return null;
                const stageTitle = isZh ? stage.titleZh : (isAr ? stage.titleAr : stage.titleEn);
                const stageDesc = isZh ? stage.descZh : (isAr ? stage.descAr : stage.descEn);
                return (
                  <div key={stage.id} className="animate-fade-in">
                    <h4 className="text-lg font-heading font-bold text-brand-gold mb-2">
                      {stageTitle}
                    </h4>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                      {stageDesc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* RESTORED CSR VIDEO CHAPTERS GALLERY */}
      <section className="section bg-[var(--color-bg-surface)] border-b border-[var(--color-border)]" id="csr-chapters">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{isAr ? 'Ù…Ø¹Ø±Ø¶ Ù…Ø¨Ø§Ø¯Ø±Ø§ØªÙ†Ø§ Ø§Ù„Ø§Ø¬ØªÙ…Ø§Ø¹ÙŠØ©' : 'CSR CASE DOSSIERS'}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)]">{isAr ? 'ÙØµÙˆÙ„ Ø§Ù„Ù…Ø³Ø¤ÙˆÙ„ÙŠØ© Ø§Ù„Ø§Ø¬ØªÙ…Ø§Ø¹ÙŠØ© ÙˆØ§Ù„Ø§Ù„ØªØ²Ø§Ù…' : 'Initiatives Showcase & Testimonials'}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>
          
          {/* Chapter 1: Philanthropy */}
          <div id="chapter-philanthropy" data-chapter="philanthropy" className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32 items-start">
            <div className="lg:col-span-4 sticky top-[120px] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-8 rounded-lg backdrop-blur-md">
              <span className="text-brand-gold text-[10px] uppercase font-bold tracking-widest block mb-2">{isAr ? 'Ø§Ù„ÙØµÙ„ Ø§Ù„Ø£ÙˆÙ„' : 'CHAPTER ONE'}</span>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)] mb-4">{isAr ? 'Ø§Ù„Ø¹Ù…Ù„ Ø§Ù„Ø®ÙŠØ±ÙŠ ÙˆØ§Ù„Ø¥Ù†Ø³Ø§Ù†ÙŠ' : 'Philanthropy & Care'}</h3>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-6">
                {isAr ? 'Ù†Ø¯Ø¹Ù… Ø§Ù„ÙØ¹Ø§Ù„ÙŠØ§Øª Ø§Ù„Ø®ÙŠØ±ÙŠØ© ÙˆÙ…Ø¨Ø§Ø¯Ø±Ø§Øª Ø±Ø¹Ø§ÙŠØ© Ø§Ù„Ø£Ø³Ø± ÙÙŠ Ø¯ÙˆÙ„Ø© Ø§Ù„Ø¥Ù…Ø§Ø±Ø§ØªØŒ Ù…Ø¹ Ø§Ù„ØªØ±ÙƒÙŠØ² Ø¹Ù„Ù‰ Ø¥Ø´Ø±Ø§Ùƒ Ù…ÙˆØ¸ÙÙŠÙ†Ø§ Ù„Ø¨Ù†Ø§Ø¡ Ø±ÙˆØ§Ø¨Ø· Ø­Ù‚ÙŠÙ‚ÙŠØ©.' : 'Supporting charitable programs and health drives that offer care to local communities in Dubai and across the UAE.'}
              </p>
              <div className="border-t border-[var(--color-border)] pt-4">
                <span className="text-brand-gold font-serif text-3xl font-bold"><AnimatedCounter endValue="15+" /></span>
                <span className="text-[var(--color-text-muted)] text-[10px] block mt-1 uppercase tracking-wider">{isAr ? 'Ù…Ø´Ø§Ø±ÙŠØ¹ Ù…Ø¬ØªÙ…Ø¹ÙŠØ© Ù…ÙƒØªÙ…Ù„Ø©' : 'Completed Community Projects'}</span>
              </div>
            </div>
            <div className="lg:col-span-8 scroll-stack-container">
              {philanthropyVideos.map((v, idx) => (
                <InlineVideoCard
                  key={v.id}
                  cardId={`csr-${v.id}`}
                  video={v}
                  playingCardId={playingCardId}
                  setPlayingCardId={setPlayingCardId}
                  isLarge={true}
                  className="scroll-stack-card"
                  lang={lang}
                />
              ))}
            </div>
          </div>

          {/* Chapter 2: Sustainability */}
          <div id="chapter-sustainability" data-chapter="sustainability" className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32 items-start">
            <div className="lg:col-span-4 sticky top-[120px] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-8 rounded-lg backdrop-blur-md">
              <span className="text-brand-gold text-[10px] uppercase font-bold tracking-widest block mb-2">{isAr ? 'Ø§Ù„ÙØµÙ„ Ø§Ù„Ø«Ø§Ù†ÙŠ' : 'CHAPTER TWO'}</span>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)] mb-4">{isAr ? 'Ø§Ù„Ø§Ø³ØªØ¯Ø§Ù…Ø© ÙˆØ§Ù„Ø¨ÙŠØ¦Ø©' : 'Sustainability & Operations'}</h3>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-6">
                {isAr ? 'Ù†Ù„ØªØ²Ù… Ø¨Ø§Ù„Ù…Ù…Ø§Ø±Ø³Ø§Øª Ø§Ù„ØµØ¯ÙŠÙ‚Ø© Ù„Ù„Ø¨ÙŠØ¦Ø© ÙÙŠ Ù…ÙƒØ§Ù† Ø¹Ù…Ù„Ù†Ø§ ÙˆØªÙ‚Ù„ÙŠÙ„ Ø§Ù„Ø§Ù†Ø¨Ø¹Ø§Ø«Ø§Øª Ø§Ù„ÙƒØ±Ø¨ÙˆÙ†ÙŠØ© Ù…Ù† Ø®Ù„Ø§Ù„ Ø§Ù„ØªØ­ÙˆÙ„ Ø§Ù„Ø±Ù‚Ù…ÙŠ Ø§Ù„ÙƒØ§Ù…Ù„ Ù„Ø®Ø¯Ù…Ø§ØªÙ†Ø§.' : 'Commitment to eco-friendly practices within our workplace, paperless document workflows, and stress management seminars.'}
              </p>
              <div className="border-t border-[var(--color-border)] pt-4">
                <span className="text-brand-gold font-serif text-3xl font-bold"><AnimatedCounter endValue="100%" /></span>
                <span className="text-[var(--color-text-muted)] text-[10px] block mt-1 uppercase tracking-wider">{isAr ? 'Ø³ÙŠØ± Ø¹Ù…Ù„ Ø±Ù‚Ù…ÙŠ Ø¨Ø§Ù„ÙƒØ§Ù…Ù„' : 'Paperless & Green Audits'}</span>
              </div>
            </div>
            <div className="lg:col-span-8 scroll-stack-container">
              {sustainabilityVideos.map((v, idx) => (
                <InlineVideoCard
                  key={v.id}
                  cardId={`csr-${v.id}`}
                  video={v}
                  playingCardId={playingCardId}
                  setPlayingCardId={setPlayingCardId}
                  isLarge={true}
                  className="scroll-stack-card"
                  lang={lang}
                />
              ))}
            </div>
          </div>

          {/* Chapter 3: Empowerment */}
          <div id="chapter-empowerment" data-chapter="empowerment" className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
            <div className="lg:col-span-4 sticky top-[120px] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-8 rounded-lg backdrop-blur-md">
              <span className="text-brand-gold text-[10px] uppercase font-bold tracking-widest block mb-2">{isAr ? 'Ø§Ù„ÙØµÙ„ Ø§Ù„Ø«Ø§Ù„Ø«' : 'CHAPTER THREE'}</span>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)] mb-4">{isAr ? 'Ø§Ù„ØªÙ…ÙƒÙŠÙ† ÙˆØ§Ù„Ø¯Ø¹Ù… Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠ' : 'Empowerment & Education'}</h3>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-6">
                {isAr ? 'Ù†Ø¹Ø²Ø² Ù†Ø´Ø± Ø§Ù„Ù…Ø¹Ø±ÙØ© Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© ÙˆØ¯Ø¹Ù… Ø£ØµØ­Ø§Ø¨ Ø§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹ Ø§Ù„Ù†Ø§Ø´Ø¦Ø© ÙˆØ§Ù„Ø´Ø±ÙƒØ§Øª Ø§Ù„ØµØºÙŠØ±Ø© Ù…Ù† Ø®Ù„Ø§Ù„ Ø¬Ù„Ø³Ø§Øª Ø§Ø³ØªØ´Ø§Ø±ÙŠØ© Ù…Ø¬Ø§Ù†ÙŠØ©.' : 'Fostering knowledge sharing, legal education scholarships, and pro-bono counsel for small business owners.'}
              </p>
              <div className="border-t border-[var(--color-border)] pt-4">
                <span className="text-brand-gold font-serif text-3xl font-bold"><AnimatedCounter endValue="250+" /></span>
                <span className="text-[var(--color-text-muted)] text-[10px] block mt-1 uppercase tracking-wider">{isAr ? 'Ø³Ø§Ø¹Ø© Ø§Ø³ØªØ´Ø§Ø±Ø© Ù…Ø¬Ø§Ù†ÙŠØ© Ø³Ù†ÙˆÙŠØ©' : 'Pro-Bono Hours Granted Annually'}</span>
              </div>
            </div>
            <div className="lg:col-span-8 scroll-stack-container">
              {empowermentVideos.map((v, idx) => (
                <InlineVideoCard
                  key={v.id}
                  cardId={`csr-${v.id}`}
                  video={v}
                  playingCardId={playingCardId}
                  setPlayingCardId={setPlayingCardId}
                  isLarge={true}
                  className="scroll-stack-card"
                  lang={lang}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UN SOCIAL GOALS ALLIANCE */}
      <section className="section bg-[var(--color-bg-surface)] border-b border-[var(--color-border)]" id="csr-unsdg">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Interactive Network */}
            <div className="lg:col-span-6">
              <SustainabilityNetwork />
            </div>

            {/* Right Column: Initiatives Content */}
            <div className="lg:col-span-6">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
                {isAr ? 'Ø§Ù„ØªØ­Ø§Ù„Ù ÙˆØ§Ù„Ø§Ù…ØªØ«Ø§Ù„ Ø§Ù„ØªÙ†Ø¸ÙŠÙ…ÙŠ' : 'UN SDG ALIGNMENT'}
              </span>
              <h2 className="text-3xl font-heading font-bold text-[var(--color-text)] mb-6">
                {isAr ? 'Ù…ÙˆØ§Ø¡Ù…Ø© Ø³ÙŠØ§Ø³Ø§ØªÙ†Ø§ Ù…Ø¹ Ø§Ù„Ù…Ø¹Ø§ÙŠÙŠØ± ÙˆØ§Ù„Ù…Ø³Ø¤ÙˆÙ„ÙŠØ© Ø§Ù„Ø¨ÙŠØ¦ÙŠØ©' : 'UN Social Goals Alliance'}
              </h2>
              <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-6">
                {isAr
                  ? 'Ù†Ø­Ø±Øµ ÙÙŠ Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ Ø¹Ù„Ù‰ Ù…ÙˆØ§Ø¡Ù…Ø© Ø§Ø³ØªØ±Ø§ØªÙŠØ¬ÙŠØ§ØªÙ†Ø§ ÙˆØ®Ø¯Ù…Ø§ØªÙ†Ø§ Ø§Ù„Ù…Ù‡Ù†ÙŠØ© Ù…Ø¹ Ù…Ø¤Ø´Ø±Ø§Øª Ø§Ù„ØªÙ†Ù…ÙŠØ© Ø§Ù„Ù…Ø³ØªØ¯Ø§Ù…Ø© Ù„Ù„Ø£Ù…Ù… Ø§Ù„Ù…ØªØ­Ø¯Ø©. ÙŠØ´Ù…Ù„ Ø°Ù„Ùƒ ØªÙ‚Ø¯ÙŠÙ… Ø§Ø³ØªØ´Ø§Ø±Ø§Øª Ù…Ø¬Ø§Ù†ÙŠØ© Ù„Ù„Ù…Ø´Ø§Ø±ÙŠØ¹ Ø§Ù„ØµØºÙŠØ±Ø©ØŒ ÙˆØ§Ù„Ø­Ø¯ Ù…Ù† Ø§Ù„Ø§Ø³ØªÙ‡Ù„Ø§Ùƒ Ø§Ù„ÙˆØ±Ù‚ÙŠØŒ ÙˆØªØ±Ø³ÙŠØ® Ø¨ÙŠØ¦Ø© Ø¹Ù…Ù„ ØµØ­ÙŠØ© ÙˆØ¢Ù…Ù†Ø© ØªØ¯Ø¹Ù… Ø§Ù„Ø³Ù„Ø§Ù…Ø© ÙˆØ§Ù„Ù†Ù…Ùˆ.'
                  : 'At Lawgical Group, we align our corporate parameters with the United Nations Sustainable Development Goals. We extend pro bono aid to micro-enterprises, secure eco-friendly workplace practices, and operate fully digital paperless contract setups.'}
              </p>
              <div className="flex flex-col gap-3">
                {[
                  { labelEn: 'Pro Bono setup assistance for micro-retailers', labelAr: 'Ù…Ø³Ø§Ø¹Ø¯Ø© Ù…Ø¬Ø§Ù†ÙŠØ© ÙÙŠ ØªØ£Ø³ÙŠØ³ Ø§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹ Ù…ØªÙ†Ø§Ù‡ÙŠØ© Ø§Ù„ØµØºØ±' },
                  { labelEn: '100% paperless document workflow audit', labelAr: 'Ø³ÙŠØ± Ø¹Ù…Ù„ Ø±Ù‚Ù…ÙŠ Ù…ØªÙƒØ§Ù…Ù„ Ø¨Ù†Ø³Ø¨Ø© 100Ùª Ø®Ø§Ù„ÙŠ Ù…Ù† Ø§Ù„Ø£ÙˆØ±Ø§Ù‚' },
                  { labelEn: 'Wellness support & health workshops for employees', labelAr: 'ÙˆØ±Ø´ Ø¹Ù…Ù„ ØµØ­ÙŠØ© Ù…ØªÙˆØ§ØµÙ„Ø© ÙˆØ¯Ø¹Ù… Ù†ÙØ³ÙŠ Ù„Ù„Ù…ÙˆØ¸ÙÙŠÙ†' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-center">
                    <span className="text-brand-gold text-xs">âœ¦</span>
                    <span className="text-xs text-[var(--color-text-muted)]">{isAr ? item.labelAr : item.labelEn}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function GlobalCollaborationMap() {
  const cx = 250;
  const cy = 150;

  const pins = [
    { id: 'dubai', name: 'Dubai HQ', x: cx, y: cy, label: 'ðŸ“ Dubai' },
    { id: 'london', name: 'London Desk', x: 180, y: 90, label: 'London' },
    { id: 'newyork', name: 'New York Desk', x: 80, y: 110, label: 'New York' },
    { id: 'singapore', name: 'Singapore Desk', x: 360, y: 195, label: 'Singapore' },
    { id: 'mumbai', name: 'Mumbai Desk', x: 310, y: 160, label: 'Mumbai' }
  ];

  return (
    <div className="w-full aspect-[5/3] bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-lg relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(var(--color-accent) 1px, transparent 1px)',
        backgroundSize: '16px 16px'
      }}></div>
      
      <svg viewBox="0 0 500 300" className="w-[90%] h-[90%] z-10">
        {pins.slice(1).map((pin) => {
          const midX = (cx + pin.x) / 2;
          const midY = (cy + pin.y) / 2 - 30;
          const pathD = `M ${cx} ${cy} Q ${midX} ${midY} ${pin.x} ${pin.y}`;
          return (
            <g key={pin.id}>
              <path
                d={pathD}
                fill="none"
                stroke="rgba(200, 169, 107, 0.15)"
                strokeWidth="1.5"
              />
              <path
                d={pathD}
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                className="map-route-line"
              />
            </g>
          );
        })}

        <circle cx={cx} cy={cy} r="12" fill="none" stroke="var(--color-accent)" strokeWidth="1" className="pulsing-pin-glow" />
        <circle cx={cx} cy={cy} r="4" fill="var(--color-accent)" />

        {pins.map((pin) => (
          <g key={pin.id}>
            {pin.id !== 'dubai' && (
              <>
                <circle cx={pin.x} cy={pin.y} r="8" fill="none" stroke="var(--color-accent)" strokeWidth="0.8" className="pulsing-pin-glow" />
                <circle cx={pin.x} cy={pin.y} r="2.5" fill="var(--color-accent)" />
              </>
            )}
            <text
              x={pin.x}
              y={pin.y - 10}
              textAnchor="middle"
              fill={pin.id === 'dubai' ? 'var(--color-accent)' : 'var(--color-text-muted)'}
              fontSize="7"
              fontWeight="bold"
              letterSpacing="0.05em"
              className="font-body"
            >
              {pin.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function LLAPage({ lang }) {
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', country: '', message: '' });
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [expandedRegion, setExpandedRegion] = useState(null);

  const trackerSections = [
    { id: 'lla-hero', labelEn: 'Global Initiative', labelAr: 'Ø§Ù„Ù…Ø¨Ø§Ø¯Ø±Ø© Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ©', labelZh: 'å…¨çƒåä½œå€¡è®®' },
    { id: 'lla-network', labelEn: 'Global Network', labelAr: 'Ø§Ù„Ø´Ø¨ÙƒØ© Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ©', labelZh: 'å…¨çƒåä½œç½‘ç»œ' },
    { id: 'lla-leadership', labelEn: 'LLA Counsel', labelAr: 'Ù…Ø¬Ù„Ø³ Ø§Ù„Ø¥Ø¯Ø§Ø±Ø©', labelZh: 'LLAç†äº‹ä¼š' },
    { id: 'lla-collaboration', labelEn: 'Global Map', labelAr: 'Ø®Ø±ÙŠØ·Ø© Ø§Ù„ØªØ¹Ø§ÙˆÙ†', labelZh: 'å…¨çƒåˆä½œç‰ˆå›¾' },
    { id: 'lla-form', labelEn: 'Partnership Registration', labelAr: 'Ø·Ù„Ø¨ Ø§Ù„Ø¹Ø¶ÙˆÙŠØ©', labelZh: 'åˆä¼™äººæ³¨å†Œ' }
  ];

  const regions = [
    {
      id: 'gcc',
      titleEn: 'GCC Desk',
      titleAr: 'Ù…ÙƒØªØ¨ Ø¯ÙˆÙ„ Ù…Ø¬Ù„Ø³ Ø§Ù„ØªØ¹Ø§ÙˆÙ† Ø§Ù„Ø®Ù„ÙŠØ¬ÙŠ',
      titleZh: 'æµ·åˆä¼šï¼ˆGCCï¼‰ä¸šåŠ¡éƒ¨',
      tagEn: 'Regional Headquarters',
      tagAr: 'Ø§Ù„Ù…Ù‚Ø± Ø§Ù„Ø¥Ù‚Ù„ÙŠÙ…ÙŠ Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠ',
      tagZh: 'åŒºåŸŸæ€»éƒ¨',
      lead: isAr ? 'Ø¯. Ø·Ø§Ø±Ù‚ Ø§Ù„Ù…Ù†ØµÙˆØ±' : (isZh ? 'å¡”é‡Œå…‹Â·é˜¿å°”Â·æ›¼è‹å°” åšå£«' : 'Dr. Tariq Al Mansoor'),
      descEn: 'Centrally based in Dubai. Oversees and directs pre-litigation notifications, civil execution enforcement, and asset tracking files across the UAE, KSA, Oman, Qatar, Kuwait, and Bahrain.',
      descAr: 'ÙŠÙ‚Ø¹ Ù…Ù‚Ø±Ù‡ ÙÙŠ Ø¯Ø¨ÙŠ. ÙŠØ´Ø±Ù ÙˆÙŠÙˆØ¬Ù‡ Ø¥Ø®Ø·Ø§Ø±Ø§Øª Ù…Ø§ Ù‚Ø¨Ù„ Ø§Ù„ØªÙ‚Ø§Ø¶ÙŠØŒ ÙˆØªØ¯Ø§Ø¨ÙŠØ± Ø§Ù„ØªÙ†ÙÙŠØ° Ø§Ù„Ù…Ø¯Ù†ÙŠØŒ ÙˆÙ…Ù„ÙØ§Øª ØªØªØ¨Ø¹ Ø§Ù„Ø£ØµÙˆÙ„ ÙÙŠ Ø§Ù„Ø¥Ù…Ø§Ø±Ø§ØªØŒ Ø§Ù„Ø³Ø¹ÙˆØ¯ÙŠØ©ØŒ Ø¹Ù…Ø§Ù†ØŒ Ù‚Ø·Ø±ØŒ Ø§Ù„ÙƒÙˆÙŠØªØŒ ÙˆØ§Ù„Ø¨Ø­Ø±ÙŠÙ†.',
      descZh: 'è®¾äºŽé˜¿è”é…‹è¿ªæ‹œæ€»éƒ¨ã€‚è´Ÿè´£ç›‘ç£å’ŒæŒ‡å¯¼é˜¿è”é…‹ã€æ²™ç‰¹é˜¿æ‹‰ä¼¯ã€é˜¿æ›¼ã€å¡å¡”å°”ã€ç§‘å¨ç‰¹å’Œå·´æž—ç­‰æµ·åˆä¼šæˆå‘˜å›½çš„è¯‰å‰é€šçŸ¥ã€æ°‘äº‹æ‰§è¡ŒåŠèµ„äº§è¿½è¸ªç­‰äº‹å®œã€‚',
      connections: isAr ? ['Ø£ÙˆØ±ÙˆØ¨Ø§', 'Ø¢Ø³ÙŠØ§ ÙˆØ§Ù„Ù…Ø­ÙŠØ· Ø§Ù„Ù‡Ø§Ø¯Ø¦', 'Ø§Ù„Ø£Ù…Ø±ÙŠÙƒÙŠØªÙŠÙ†'] : (isZh ? ['æ¬§æ´²', 'äºšå¤ª', 'ç¾Žæ´²'] : ['Europe', 'Asia Pacific', 'Americas'])
    },
    {
      id: 'europe',
      titleEn: 'Europe Desk',
      titleAr: 'Ù…ÙƒØªØ¨ Ø£ÙˆØ±ÙˆØ¨Ø§ ÙˆØ§Ù„Ø´Ø±ÙŠÙƒ Ø§Ù„Ø¯ÙˆÙ„ÙŠ',
      titleZh: 'æ¬§æ´²ä¸šåŠ¡éƒ¨',
      tagEn: 'Cross-Border Enforcement',
      tagAr: 'Ø¥Ù†ÙØ§Ø° Ø§Ù„Ù‚Ø§Ù†ÙˆÙ† Ø¹Ø§Ø¨Ø± Ø§Ù„Ø­Ø¯ÙˆØ¯',
      tagZh: 'è·¨å¢ƒæ‰§è¡Œ',
      lead: isAr ? 'Ø¥Ù„ÙŠØ²Ø§Ø¨ÙŠØ« Ø³ØªÙŠØ±Ù„ÙŠÙ†Øº' : (isZh ? 'ä¼Šä¸½èŽŽç™½Â·æ–¯ç‰¹æž—' : 'Elizabeth Sterling'),
      descEn: 'Liaison office operating in London & Paris. Coordinates transnational asset recoveries, financial compliance advisory, and multi-jurisdictional enforcement treaties between European bodies and GCC jurisdictions.',
      descAr: 'Ù…ÙƒØªØ¨ Ø§ØªØµØ§Ù„ ÙŠÙ†Ø´Ø· ÙÙŠ Ù„Ù†Ø¯Ù† ÙˆØ¨Ø§Ø±ÙŠØ³. ÙŠÙ†Ø³Ù‚ Ø§Ø³ØªØ±Ø¯Ø§Ø¯ Ø§Ù„Ø£ØµÙˆÙ„ Ø¹Ø¨Ø± Ø§Ù„Ø­Ø¯ÙˆØ¯ØŒ ÙˆØ§Ù„Ø§Ø³ØªØ´Ø§Ø±Ø§Øª Ø§Ù„Ù…Ø§Ù„ÙŠØ©ØŒ ÙˆÙ…Ø¹Ø§Ù‡Ø¯Ø§Øª Ø§Ù„Ø¥Ù†ÙØ§Ø° Ø¨ÙŠÙ† Ø§Ù„Ù‡ÙŠØ¦Ø§Øª Ø§Ù„Ø£ÙˆØ±ÙˆØ¨ÙŠØ© ÙˆØ§Ù„Ø¬Ù‡Ø§Øª Ø§Ù„Ù‚Ø¶Ø§Ø¦ÙŠØ© ÙÙŠ Ø§Ù„Ø®Ù„ÙŠØ¬.',
      descZh: 'è®¾äºŽè‹±å›½ä¼¦æ•¦åŠæ³•å›½å·´é»Žçš„è”ç»œåŠžå…¬å®¤ã€‚åè°ƒæ¬§æ´²æœºæž„ä¸Žæµ·åˆä¼šå¸æ³•ç®¡è¾–åŒºä¹‹é—´çš„è·¨å›½èµ„äº§æ”¶å›žã€é‡‘èžåˆè§„å’¨è¯¢ä»¥åŠå¤šå¸æ³•ç®¡è¾–åŒºæ‰§è¡Œåå®šã€‚',
      connections: isAr ? ['Ù…Ø¬Ù„Ø³ Ø§Ù„ØªØ¹Ø§ÙˆÙ† Ø§Ù„Ø®Ù„ÙŠØ¬ÙŠ', 'Ø§Ù„Ø£Ù…Ø±ÙŠÙƒÙŠØªÙŠÙ†'] : (isZh ? ['æµ·åˆä¼š', 'ç¾Žæ´²'] : ['GCC', 'Americas'])
    },
    {
      id: 'asia',
      titleEn: 'Asia Pacific Desk',
      titleAr: 'Ù…ÙƒØªØ¨ Ø¢Ø³ÙŠØ§ ÙˆØ§Ù„Ù…Ø­ÙŠØ· Ø§Ù„Ù‡Ø§Ø¯Ø¦',
      titleZh: 'äºšå¤ªä¸šåŠ¡éƒ¨',
      tagEn: 'Trade & Maritime Commerce',
      tagAr: 'Ø§Ù„ØªØ¬Ø§Ø±Ø© ÙˆØ§Ù„Ù†Ù‚Ù„ Ø§Ù„Ø¨Ø­Ø±ÙŠ',
      tagZh: 'è´¸æ˜“ä¸Žæµ·äº‹å•†ä¸š',
      lead: isAr ? 'ÙƒÙ†Ø¬ÙŠ ØªØ§Ù†Ø§ÙƒØ§' : (isZh ? 'ç”°ä¸­å¥äºŒ' : 'Kenji Tanaka'),
      descEn: 'Centered in Singapore & Mumbai. Focuses on joint venture advisory, commercial contract breaches, maritime cargo claims, and trade finance default recovery across East and South Asia.',
      descAr: 'ÙŠØ±ØªÙƒØ² ÙÙŠ Ø³Ù†ØºØ§ÙÙˆØ±Ø© ÙˆÙ…ÙˆÙ…Ø¨Ø§ÙŠ. ÙŠØ±ÙƒØ² Ø¹Ù„Ù‰ Ø§Ø³ØªØ´Ø§Ø±Ø§Øª Ø§Ù„Ù…Ø´Ø§Ø±ÙŠØ¹ Ø§Ù„Ù…Ø´ØªØ±ÙƒØ©ØŒ ÙˆØ®Ø±Ù‚ Ø§Ù„Ø¹Ù‚ÙˆØ¯ Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ©ØŒ ÙˆÙ…Ø·Ø§Ù„Ø¨Ø§Øª Ø§Ù„Ø´Ø­Ù† Ø§Ù„Ø¨Ø­Ø±ÙŠØŒ ÙˆØªØ­ØµÙŠÙ„ ØªØ¹Ø«Ø± Ø§Ù„ØªÙ…ÙˆÙŠÙ„ Ø§Ù„ØªØ¬Ø§Ø±ÙŠ ÙÙŠ Ø´Ø±Ù‚ ÙˆØ¬Ù†ÙˆØ¨ Ø¢Ø³ÙŠØ§.',
      descZh: 'ä»¥æ–°åŠ å¡å’Œå°åº¦å­Ÿä¹°ä¸ºä¸­å¿ƒã€‚é‡ç‚¹å¤„ç†ä¸œäºšåŠå—äºšåœ°åŒºçš„åˆèµ„ä¼ä¸šå’¨è¯¢ã€å•†äº‹åˆåŒè¿çº¦ã€æµ·äº‹è´§è¿ç´¢èµ”ä»¥åŠè´¸æ˜“èžèµ„è¿çº¦æ”¶å›žã€‚',
      connections: isAr ? ['Ù…Ø¬Ù„Ø³ Ø§Ù„ØªØ¹Ø§ÙˆÙ† Ø§Ù„Ø®Ù„ÙŠØ¬ÙŠ', 'Ø£ÙˆØ±ÙˆØ¨Ø§'] : (isZh ? ['æµ·åˆä¼š', 'æ¬§æ´²'] : ['GCC', 'Europe'])
    },
    {
      id: 'americas',
      titleEn: 'Americas Desk',
      titleAr: 'Ù…ÙƒØªØ¨ Ø§Ù„Ø£Ù…Ø±ÙŠÙƒÙŠØªÙŠÙ† ÙˆØ§Ù„Ø§Ù…ØªØ«Ø§Ù„',
      titleZh: 'ç¾Žæ´²ä¸šåŠ¡éƒ¨',
      tagEn: 'Corporate Setup & Compliance',
      tagAr: 'ØªØ£Ø³ÙŠØ³ Ø§Ù„Ø´Ø±ÙƒØ§Øª ÙˆØ§Ù„Ø§Ù…ØªØ«Ø§Ù„',
      tagZh: 'ä¼ä¸šè®¾ç«‹ä¸Žåˆè§„',
      lead: isAr ? 'Ù…Ø§Ø±ÙƒÙˆØ³ ÙØ§Ù†Ø³' : (isZh ? 'é©¬åº“æ–¯Â·å‡¡æ–¯' : 'Marcus Vance'),
      descEn: 'Partner liaison based in New York. Facilitates international corporate setup, ADR dispute management, enforcement of international arbitration rewards, and US-GCC regulatory compliance audits.',
      descAr: 'Ø´Ø±ÙŠÙƒ Ø§ØªØµØ§Ù„ Ù…Ù‚Ø±Ù‡ Ù†ÙŠÙˆÙŠÙˆØ±Ùƒ. ÙŠØ³Ù‡Ù„ Ø§Ù„ØªØ£Ø³ÙŠØ³ Ø§Ù„Ø¯ÙˆÙ„ÙŠ Ù„Ù„Ø´Ø±ÙƒØ§ØªØŒ ÙˆØ¥Ø¯Ø§Ø±Ø© Ù…Ù†Ø§Ø²Ø¹Ø§Øª Ø§Ù„ØªØ­ÙƒÙŠÙ… Ø§Ù„Ø¨Ø¯ÙŠÙ„Ø©ØŒ ÙˆØ¥Ù†ÙØ§Ø° Ø£Ø­ÙƒØ§Ù… Ø§Ù„ØªØ­ÙƒÙŠÙ… Ø§Ù„Ø¯ÙˆÙ„ÙŠØ©ØŒ ÙˆÙ…Ø±Ø§Ø¬Ø¹Ø§Øª Ø§Ù„Ø§Ù…ØªØ«Ø§Ù„ Ø§Ù„ØªÙ†Ø¸ÙŠÙ…ÙŠ.',
      descZh: 'è®¾äºŽç¾Žå›½çº½çº¦çš„è”ç»œå¤„ã€‚ååŠ©å›½é™…ä¼ä¸šè®¾ç«‹ã€æ›¿ä»£äº‰è®®è§£å†³ï¼ˆADRï¼‰ç®¡ç†ã€å›½é™…ä»²è£è£å†³æ‰§è¡Œä»¥åŠç¾Žæ¹¾-æµ·åˆä¼šç›‘ç®¡åˆè§„å®¡è®¡ã€‚',
      connections: isAr ? ['Ù…Ø¬Ù„Ø³ Ø§Ù„ØªØ¹Ø§ÙˆÙ† Ø§Ù„Ø®Ù„ÙŠØ¬ÙŠ', 'Ø£ÙˆØ±ÙˆØ¨Ø§'] : (isZh ? ['æµ·åˆä¼š', 'æ¬§æ´²'] : ['GCC', 'Europe'])
    }
  ];

  const regionNodes = [
    { id: 'gcc', label: isZh ? 'æµ·åˆä¼šä¸šåŠ¡éƒ¨' : (isAr ? 'Ù…ÙƒØªØ¨ Ø§Ù„Ø®Ù„ÙŠØ¬' : 'GCC Desk'), x: 420, y: 220 },
    { id: 'europe', label: isZh ? 'æ¬§æ´²ä¸šåŠ¡éƒ¨' : (isAr ? 'Ù…ÙƒØªØ¨ Ø£ÙˆØ±ÙˆØ¨Ø§' : 'Europe Desk'), x: 270, y: 130 },
    { id: 'asia', label: isZh ? 'äºšå¤ªä¸šåŠ¡éƒ¨' : (isAr ? 'Ù…ÙƒØªØ¨ Ø¢Ø³ÙŠØ§' : 'Asia Pacific'), x: 480, y: 180 },
    { id: 'americas', label: isZh ? 'ç¾Žæ´²ä¸šåŠ¡éƒ¨' : (isAr ? 'Ù…ÙƒØªØ¨ Ø§Ù„Ø£Ù…Ø±ÙŠÙƒÙŠØªÙŠÙ†' : 'Americas Desk'), x: 120, y: 180 }
  ];

  const lines = [
    { from: 'gcc', to: 'europe' },
    { from: 'gcc', to: 'asia' },
    { from: 'gcc', to: 'americas' },
    { from: 'europe', to: 'americas' },
    { from: 'europe', to: 'asia' }
  ];

  const leaders = [
    {
      name: isAr ? 'Ø¯. Ø·Ø§Ø±Ù‚ Ø§Ù„Ù…Ù†ØµÙˆØ±' : (isZh ? 'å¡”é‡Œå…‹Â·é˜¿å°”Â·æ›¼è‹å°” åšå£«' : 'Dr. Tariq Al Mansoor'),
      role: isAr ? 'Ø±Ø¦ÙŠØ³ Ù…Ø¬Ù„Ø³ LLA' : (isZh ? 'LLA ç†äº‹ä¼šä¸»å¸­' : 'Chairman, LLA Council'),
      desc: isAr 
        ? 'Ø®Ø¨ÙŠØ± ÙÙŠ Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ø¥Ø¬Ø±Ø§Ø¡Ø§Øª Ø§Ù„Ù…Ø¯Ù†ÙŠØ© ÙÙŠ Ø¯ÙˆÙ„ Ø§Ù„Ø®Ù„ÙŠØ¬ ÙˆØ§Ù„ØªØ­ÙƒÙŠÙ… Ø§Ù„Ø¯ÙˆÙ„ÙŠ.'
        : (isZh 
            ? 'æµ·åˆä¼šï¼ˆGCCï¼‰æ°‘äº‹è¯‰è®¼æ³•ä¸Žå›½é™…ä»²è£é¢†åŸŸä¸“å®¶ã€‚'
            : 'Expert in GCC Civil Procedure Law and International Arbitration.'),
      img: '/images/portraits/essa-al-nuaimi.png'
    },
    {
      name: isAr ? 'Ø¥Ù„ÙŠØ²Ø§Ø¨ÙŠØ« Ø³ØªÙŠØ±Ù„ÙŠÙ†Øº' : (isZh ? 'ä¼Šä¸½èŽŽç™½Â·æ–¯ç‰¹æž—' : 'Elizabeth Sterling'),
      role: isAr ? 'Ù…Ø¯ÙŠØ±Ø© Ù…ÙƒØªØ¨ Ø§Ù„Ø§ØªØµØ§Ù„ Ø§Ù„Ø£ÙˆØ±ÙˆØ¨ÙŠ' : (isZh ? 'æ¬§æ´²è”ç»œå¤„æ€»ç›‘' : 'Director, European Liaison'),
      desc: isAr
        ? 'Ø®Ø¨Ø±Ø© ØªØ²ÙŠØ¯ Ø¹Ù† 18 Ø¹Ø§Ù…Ø§Ù‹ ÙÙŠ ØªØ³ÙˆÙŠØ© Ù…Ù†Ø§Ø²Ø¹Ø§Øª Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡ ÙˆØ§Ù„ØªØ­ØµÙŠÙ„ Ø¹Ø§Ø¨Ø± Ù„Ù„Ø­Ø¯ÙˆØ¯.'
        : (isZh
            ? 'åœ¨ç§äººå®¢æˆ·äº‰è®®è§£å†³å’Œè·¨å¢ƒå€ºåŠ¡å›žæ”¶é¢†åŸŸæ‹¥æœ‰è¶…è¿‡18å¹´çš„ä¸°å¯Œæ‰§ä¸šç»éªŒã€‚'
            : 'Over 18 years in private client dispute resolution and cross-border collections.'),
      img: '/images/portraits/fathima-salam.png'
    },
    {
      name: isAr ? 'ÙƒÙ†Ø¬ÙŠ ØªØ§Ù†Ø§ÙƒØ§' : (isZh ? 'ç”°ä¸­å¥äºŒ' : 'Kenji Tanaka'),
      role: isAr ? 'Ø±Ø¦ÙŠØ³ Ù…ÙƒØªØ¨ Ø§Ù„ØªØ¬Ø§Ø±Ø© Ù„Ø¢Ø³ÙŠØ§ ÙˆØ§Ù„Ù…Ø­ÙŠØ· Ø§Ù„Ù‡Ø§Ø¯Ø¦' : (isZh ? 'äºšå¤ªè´¸æ˜“éƒ¨ä¸»ç®¡' : 'Head, Asia Pacific Trade Desk'),
      desc: isAr
        ? 'Ù…ØªØ®ØµØµ ÙÙŠ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ† Ø§Ù„Ø¨Ø­Ø±ÙŠ ÙˆÙ…Ù†Ø§Ø²Ø¹Ø§Øª Ø§Ù„Ø§Ø³ØªØ«Ù…Ø§Ø± Ø§Ù„ØªØ¬Ø§Ø±ÙŠ Ø¹Ø§Ø¨Ø± Ø§Ù„Ø­Ø¯ÙˆØ¯.'
        : (isZh
            ? 'æµ·å•†æ³•åŠè·¨å¢ƒå•†ä¸šæŠ•èµ„äº‰è®®è§£å†³ä¸“å®¶ã€‚'
            : 'Specialist in maritime law and cross-border commercial investment disputes.'),
      img: '/images/portraits/abdelrehman-barakat.png'
    }
  ];

  const T = {
    en: {
      eyebrow: 'SUCCESSFUL COLLABORATION',
      title: 'LLA - Lawgical Legal Association',
      desc: 'LLA - Lawgical Legal Association is an initiative of the Lawgical Group wherein we are associated with experts (Lawyers, Corporate Legal Consultants, Collection Specialists, and Counsels) around the globe in over 130 countries.',
      netEyebrow: 'LLA GLOBAL NETWORK',
      netTitle: 'Continental Knowledge Desks',
      leadLabel: 'Lead Coordinator:',
      connLabel: 'Connected Global Desks:',
      leadEyebrow: 'LLA LEADERSHIP COUNCIL',
      leadTitle: 'Steering Council & Liaison Officers',
      collEyebrow: 'LLA Global Collaboration',
      collTitle: 'Premium Global Collaboration Network',
      collDesc: 'We operate direct, real-time collaboration channels between global legal desks and local enforcement offices. This enables seamless, cross-border execution of civil awards and asset recovery.',
      statCountries: 'Countries',
      statFirms: 'Partner Firms',
      statCoord: 'Coordination',
      statRecovery: 'Recovery Support',
      exploreBtn: 'Explore Global Network',
      registerEyebrow: 'Empowering Global Business',
      registerTitle: 'Empowering Global Business through Legal Expertise',
      registerDesc1: 'The United Arab Emirates (UAE) has emerged as a global business hub, attracting investors and entrepreneurs from around the world. At Lawgical Group through Lawgical Legal Association (LLA), we operate a vast network of experts in over 130 countries.',
      registerDesc2: 'By partnering with us, SMEs and Large Corporates can access a strong and seamless suite of services, paving the way ahead, LEGALLY, and diversifying their sources of revenue to new markets.',
      formHeader: 'Register today',
      formDesc: 'Join our global network of legal partners.',
      successHeader: 'Registration Submitted',
      successDesc: 'We will review your submission and contact you shortly.',
      labelName: 'Full Name',
      labelEmail: 'Email Address',
      labelCompany: 'Company / Firm',
      labelCountry: 'Country',
      submitBtn: 'Submit Application'
    },
    ar: {
      eyebrow: 'Ø§Ù„ØªØ¹Ø§ÙˆÙ† Ø§Ù„Ø¯ÙˆÙ„ÙŠ',
      title: 'Ø¬Ù…Ø¹ÙŠØ© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© (LLA)',
      desc: 'Ø¬Ù…Ø¹ÙŠØ© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ù‡ÙŠ Ù…Ø¨Ø§Ø¯Ø±Ø© Ù…Ù† Ù…Ø¬Ù…ÙˆØ¹Ø© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ Ø­ÙŠØ« Ù†Ø±ØªØ¨Ø· Ø¨Ø§Ù„Ø®Ø¨ÙŠØ± (Ù…Ø­Ø§Ù…ÙˆÙ†ØŒ Ù…Ø³ØªØ´Ø§Ø±ÙˆÙ† Ù‚Ø§Ù†ÙˆÙ†ÙŠÙˆÙ† Ù„Ù„Ø´Ø±ÙƒØ§ØªØŒ Ø£Ø®ØµØ§Ø¦ÙŠÙˆ ØªØ­ØµÙŠÙ„ ÙˆÙ…Ø³ØªØ´Ø§Ø±ÙˆÙ†) Ø­ÙˆÙ„ Ø§Ù„Ø¹Ø§Ù„Ù… ÙÙŠ Ø£ÙƒØ«Ø± Ù…Ù† 130 Ø¯ÙˆÙ„Ø©.',
      netEyebrow: 'Ù…ÙƒØ§ØªØ¨ Ø§Ù„ØªÙ†Ø³ÙŠÙ‚ Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ©',
      netTitle: 'ØªÙƒØ§Ù…Ù„ Ù‚Ø§Ù†ÙˆÙ†ÙŠ Ø¹Ø§Ø¨Ø± Ù„Ù„Ù‚Ø§Ø±Ø§Øª',
      leadLabel: 'Ø§Ù„Ù…Ù†Ø³Ù‚ Ø§Ù„Ø±Ø¦ÙŠØ³ÙŠ:',
      connLabel: 'Ø§Ù„Ù…ÙƒØ§ØªØ¨ Ø§Ù„Ø´Ø±ÙŠÙƒØ©:',
      leadEyebrow: 'Ù…Ø¬Ù„Ø³ Ø¬Ù…Ø¹ÙŠØ© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„',
      leadTitle: 'Ø´Ø±Ø§ÙƒØ§Øª Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø¨Ø¥Ø´Ø±Ø§Ù Ø®Ø¨Ø±Ø§Ø¡',
      collEyebrow: 'ØªÙƒØ§Ù…Ù„ ÙˆØªØ­ØµÙŠÙ„ Ø¹Ø§Ø¨Ø± Ù„Ù„Ø­Ø¯ÙˆØ¯',
      collTitle: 'Ø´Ø¨ÙƒØ© Ø¥Ù†ÙØ§Ø° Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø³Ø±ÙŠØ¹Ø© ÙˆØ¹Ø§Ø¨Ø±Ø© Ù„Ù„Ø­Ø¯ÙˆØ¯',
      collDesc: 'Ù…Ù† Ø®Ù„Ø§Ù„ Ø±Ø¨Ø· Ù…ÙƒØ§ØªØ¨ Ø§Ù„ØªÙ†Ø³ÙŠÙ‚ ÙˆØ§Ù„Ù…Ø­Ø§Ù…Ø§Ø© Ø§Ù„Ø´Ø±ÙŠÙƒØ© Ø­ÙˆÙ„ Ø§Ù„Ø¹Ø§Ù„Ù…ØŒ Ù†Ù‚Ø¯Ù… Ø®Ø¯Ù…Ø§Øª Ø¥Ù†ÙØ§Ø° Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© ÙˆØ£ÙˆØ§Ù…Ø± Ø­Ø¬Ø² Ø¹Ø§Ø¨Ø±Ø© Ù„Ù„Ø­Ø¯ÙˆØ¯ Ø¨Ø³Ø±Ø¹Ø© ÙˆØ³Ù„Ø§Ø³Ø© ØªØ§Ù…Ø© Ù„Ø­Ù…Ø§ÙŠØ© Ø­Ù‚ÙˆÙ‚ Ø¹Ù…Ù„Ø§Ø¦Ù†Ø§ Ø§Ù„Ù…Ø§Ù„ÙŠØ©.',
      statCountries: 'Ø¯ÙˆÙ„Ø© Ø´Ø±ÙŠÙƒØ© Ù†Ø´Ø·Ø©',
      statFirms: 'Ø´Ø±ÙƒØ© Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© Ø´Ø±ÙŠÙƒØ©',
      statCoord: 'ØªÙ†Ø³ÙŠÙ‚ Ø¹Ù„Ù‰ Ù…Ø¯Ø§Ø± Ø§Ù„Ø³Ø§Ø¹Ø©',
      statRecovery: 'Ù…Ø¹Ø¯Ù„ Ù†Ø¬Ø§Ø­ Ø§Ù„Ø¯Ø¹Ù… ÙˆØ§Ù„Ø§Ø³ØªØ±Ø¯Ø§Ø¯',
      exploreBtn: 'Ø§Ø³ØªÙƒØ´Ù Ø§Ù„Ø´Ø¨ÙƒØ© Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ©',
      registerEyebrow: 'ØªÙ…ÙƒÙŠÙ† Ø§Ù„Ø£Ø¹Ù…Ø§Ù„ Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ©',
      registerTitle: 'ØªÙ…ÙƒÙŠÙ† Ø§Ù„Ø£Ø¹Ù…Ø§Ù„ Ø§Ù„ØªØ¬Ø§Ø±ÙŠØ© Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ© Ù…Ù† Ø®Ù„Ø§Ù„ Ø§Ù„Ø®Ø¨Ø±Ø© Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ©',
      registerDesc1: 'Ø¨Ø±Ø²Øª Ø¯ÙˆÙ„Ø© Ø§Ù„Ø¥Ù…Ø§Ø±Ø§Øª Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© Ø§Ù„Ù…ØªØ­Ø¯Ø© ÙƒÙ…Ø±ÙƒØ² Ø£Ø¹Ù…Ø§Ù„ Ø¹Ø§Ù„Ù…ÙŠØŒ Ø­ÙŠØ« ØªØ¬ØªØ°Ø¨ Ø§Ù„Ù…Ø³ØªØ«Ù…Ø±ÙŠÙ† ÙˆØ±ÙˆØ§Ø¯ Ø§Ù„Ø£Ø¹Ù…Ø§Ù„ Ù…Ù† Ø¬Ù…ÙŠØ¹ Ø£Ù†Ø­Ø§Ø¡ Ø§Ù„Ø¹Ø§Ù„Ù…. ÙˆÙ…Ù† Ø®Ù„Ø§Ù„ Ø¬Ù…Ø¹ÙŠØ© Ù„ÙˆØ¬ÙŠÙƒØ§Ù„ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠØ© (LLA)ØŒ Ù†Ø¯ÙŠØ± Ø´Ø¨ÙƒØ© ÙˆØ§Ø³Ø¹Ø© Ù…Ù† Ø§Ù„Ø®Ø¨Ø±Ø© ÙÙŠ Ø£ÙƒØ«Ø± Ù…Ù† 130 Ø¯ÙˆÙ„Ø©.',
      registerDesc2: 'Ù…Ù† Ø®Ù„Ø§Ù„ Ø§Ù„Ø´Ø±Ø§ÙƒØ© Ù…Ø¹Ù†Ø§ØŒ ÙŠÙ…ÙƒÙ† Ù„Ù„Ù…Ø¤Ø³Ø³Ø§Øª ÙˆØ§Ù„Ø´Ø±ÙƒØ§Øª Ø§Ù„ÙƒØ¨ÙŠØ±Ø© Ø§Ù„ÙˆØµÙˆÙ„ Ø¥Ù„Ù‰ Ø®Ø¯Ù…Ø§Øª Ù‚ÙˆÙŠØ© ÙˆØ³Ù„Ø³Ø©ØŒ Ù…Ù…Ø§ ÙŠÙ…Ù‡Ø¯ Ø§Ù„Ø·Ø±ÙŠÙ‚ Ù„Ù„Ù…Ø³ØªÙ‚Ø¨Ù„ Ù‚Ø§Ù†ÙˆÙ†ÙŠØ§Ù‹ ÙˆÙŠÙ†ÙˆØ¹ Ù…ØµØ§Ø¯Ø± Ø¥ÙŠØ±Ø§Ø¯Ø§ØªÙ‡Ù… Ø¥Ù„Ù‰ Ø£Ø³ÙˆØ§Ù‚ Ø¬Ø¯ÙŠØ¯Ø©.',
      formHeader: 'Ø³Ø¬Ù„ Ø§Ù‡ØªÙ…Ø§Ù…Ùƒ Ø§Ù„ÙŠÙˆÙ…',
      formDesc: 'Ø§Ù†Ø¶Ù… Ø¥Ù„Ù‰ Ø´Ø¨ÙƒØªÙ†Ø§ Ø§Ù„Ø¹Ø§Ù„Ù…ÙŠØ© Ù…Ù† Ø§Ù„Ø´Ø±ÙƒØ§Ø¡ Ø§Ù„Ù‚Ø§Ù†ÙˆÙ†ÙŠÙŠÙ†.',
      successHeader: 'Ø´ÙƒØ±Ø§Ù‹ Ù„ØªØ³Ø¬ÙŠÙ„Ùƒ',
      successDesc: 'Ø³Ù†Ù‚ÙˆÙ… Ø¨Ù…Ø±Ø§Ø¬Ø¹Ø© Ø·Ù„Ø¨Ùƒ ÙˆØ§Ù„ØªÙˆØ§ØµÙ„ Ù…Ø¹Ùƒ Ù‚Ø±ÙŠØ¨Ø§Ù‹.',
      labelName: 'Ø§Ù„Ø§Ø³Ù… Ø¨Ø§Ù„ÙƒØ§Ù…Ù„',
      labelEmail: 'Ø§Ù„Ø¨Ø±ÙŠØ¯ Ø§Ù„Ø¥Ù„ÙƒØªØ±ÙˆÙ†ÙŠ',
      labelCompany: 'Ø§Ù„Ø´Ø±ÙƒØ© / Ø¬Ù‡Ø© Ø§Ù„Ø¹Ù…Ù„',
      labelCountry: 'Ø§Ù„Ø¯ÙˆÙ„Ø©',
      submitBtn: 'ØªÙ‚Ø¯ÙŠÙ… Ø§Ù„Ø·Ù„Ø¨'
    },
    zh: {
      eyebrow: 'è·¨å›½æ³•å¾‹åä½œ',
      title: 'LLA - ç½—æ°æ³•å¾‹è”ç›Ÿ',
      desc: 'LLA ç½—æ°æ³•å¾‹è”ç›Ÿæ˜¯ç”± Lawgical Groupï¼ˆç½—æ°é¡¾é—®é›†å›¢ï¼‰å‘èµ·çš„å›½é™…æ³•å¾‹åä½œå€¡è®®ã€‚æˆ‘ä»¬ä¸Žå…¨çƒ 130 å¤šä¸ªå›½å®¶çš„å„é¢†åŸŸä¸“å®¶ï¼ˆåŒ…æ‹¬æ‰§ä¸šå¾‹å¸ˆã€å…¬å¸æ³•å¾‹é¡¾é—®ã€å€ºåŠ¡å‚¬æ”¶ä¸“å®¶åŠæ³•å¾‹é¡¾é—®ï¼‰å»ºç«‹äº†ç´§å¯†çš„åˆä½œä¼™ä¼´å…³ç³»ã€‚',
      netEyebrow: 'LLA å…¨çƒåä½œç½‘ç»œ',
      netTitle: 'å…¨çƒå„å¤§æ´²ä¸šåŠ¡éƒ¨',
      leadLabel: 'é¦–å¸­åè°ƒå®˜:',
      connLabel: 'å¯¹æŽ¥å…¨çƒå·¥ä½œç»„:',
      leadEyebrow: 'LLA é¢†å¯¼å§”å‘˜ä¼š',
      leadTitle: 'æŒ‡å¯¼å§”å‘˜ä¼šä¸Žè”ç»œå®˜å‘˜',
      collEyebrow: 'LLA å…¨çƒä¸šåŠ¡ååŒ',
      collTitle: 'é«˜è´¨æ•ˆçš„å…¨çƒåä½œç½‘ç»œ',
      collDesc: 'æˆ‘ä»¬åœ¨å…¨çƒæ³•å¾‹æœåŠ¡å°ä¸Žæœ¬åœ°æ‰§è¡Œæœºæž„ä¹‹é—´å»ºç«‹å¹¶è¿è¥ç›´æŽ¥ã€å®žæ—¶çš„åä½œæ¸ é“ï¼Œå®žçŽ°æ°‘äº‹åˆ¤å†³çš„æ— ç¼è·¨å¢ƒæ‰§è¡Œå’Œèµ„äº§å›žæ”¶ã€‚',
      statCountries: 'åä½œè¦†ç›–å›½å®¶',
      statFirms: 'åˆä½œä¼™ä¼´äº‹åŠ¡æ‰€',
      statCoord: 'è·¨æ—¶åŒºé«˜æ•ˆåä½œ',
      statRecovery: 'æ‰§è¡Œä¸Žå›žæ”¶æ”¯æŒçŽ‡',
      exploreBtn: 'æŽ¢ç´¢å…¨çƒåˆä½œç½‘ç»œ',
      registerEyebrow: 'èµ‹èƒ½å…¨çƒå•†åŠ¡',
      registerTitle: 'ä»¥æ³•å¾‹ä¸“ä¸šçŸ¥è¯†èµ‹èƒ½å…¨çƒå•†ä¸šå‘å±•',
      registerDesc1: 'é˜¿æ‹‰ä¼¯è”åˆé…‹é•¿å›½ï¼ˆé˜¿è”é…‹ï¼‰å·²æˆä¸ºå…¨çƒå•†ä¸šæž¢çº½ï¼Œå¸å¼•ç€ä¸–ç•Œå„åœ°çš„æŠ•èµ„è€…å’Œåˆ›ä¸šè€…ã€‚åœ¨ Lawgical Groupï¼Œæˆ‘ä»¬é€šè¿‡ LLA ç½—æ°æ³•å¾‹è”ç›Ÿåœ¨è¶…è¿‡ 130 ä¸ªå›½å®¶è¿è¥ç€å¹¿æ³›çš„ä¸“å®¶åˆä½œç½‘ç»œã€‚',
      registerDesc2: 'é€šè¿‡ä¸Žæˆ‘ä»¬åˆä½œï¼Œä¸­å°ä¼ä¸šå’Œå¤§åž‹é›†å›¢å¯ä»¥èŽ·å¾—å¼ºå¤§è€Œæ— ç¼çš„æ³•å¾‹å’Œä¸šåŠ¡æ”¯æŒï¼Œåˆæ³•åˆè§„åœ°ä¸ºæœªæ¥å‘å±•é“ºå¹³é“è·¯ï¼Œå¹¶å°†ä¸šåŠ¡æ”¶å…¥æ¥æºæ‹“å±•åˆ°æ–°å¸‚åœºã€‚',
      formHeader: 'å³åˆ»æ³¨å†ŒåŠ å…¥',
      formDesc: 'åŠ å…¥æˆ‘ä»¬çš„å…¨çƒæ³•å¾‹åˆä½œä¼™ä¼´ç½‘ç»œã€‚',
      successHeader: 'æ³¨å†Œä¿¡æ¯å·²æäº¤',
      successDesc: 'æˆ‘ä»¬å°†å®¡æ ¸æ‚¨çš„æäº¤å†…å®¹ï¼Œå¹¶å°½å¿«ä¸Žæ‚¨è”ç³»ã€‚',
      labelName: 'å®Œæ•´å§“å',
      labelEmail: 'ç”µå­é‚®ç®±',
      labelCompany: 'å…¬å¸ / å¾‹å¸ˆäº‹åŠ¡æ‰€',
      labelCountry: 'æ‰€å±žå›½å®¶',
      submitBtn: 'æäº¤ç”³è¯·'
    }
  }[lang] || {};

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="bg-[var(--color-bg)] text-[var(--color-text)] relative">
      <PageScrollTracker sections={trackerSections} lang={lang} />
      <style>{`
        @keyframes dashMove {
          to {
            stroke-dashoffset: -20;
          }
        }
      `}</style>

      {/* Editorial Header */}
      <section className="section bg-[var(--color-bg-surface)] pt-32 pb-24 border-b border-[var(--color-border)]" id="lla-hero">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-text)] mb-6">{T.title}</h1>
          <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mb-8"></div>
          <p className="text-[var(--color-text-muted)] text-base md:text-lg leading-relaxed">
            {T.desc}
          </p>
        </div>
      </section>

      {/* LLA Global Network Board */}
      <section className="section bg-[var(--color-bg)] border-b border-[var(--color-border)]" id="lla-network">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.netEyebrow}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)]">{T.netTitle}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Regional Desk Cards */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {regions.map((region) => {
                const isActive = expandedRegion === region.id;
                const isHovered = hoveredRegion === region.id;
                return (
                  <div 
                    key={region.id}
                    className={`network-desk-card bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text)] ${isActive ? 'active' : ''} ${isHovered ? 'border-brand-gold' : ''}`}
                    onClick={() => setExpandedRegion(isActive ? null : region.id)}
                    onMouseEnter={() => setHoveredRegion(region.id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                  >
                    <div className="network-desk-header border-b border-[var(--color-border-light)]">
                      <div>
                        <span className="text-[9px] font-body font-bold text-brand-gold uppercase tracking-wider block mb-1">
                          {isZh ? region.tagZh : (isAr ? region.tagAr : region.tagEn)}
                        </span>
                        <h3 className="text-base font-heading font-bold text-[var(--color-text)]">
                          {isZh ? region.titleZh : (isAr ? region.titleAr : region.titleEn)}
                        </h3>
                      </div>
                      <span className="text-brand-gold text-xs transition-transform duration-300" style={{ transform: isActive ? 'rotate(45deg)' : 'rotate(0deg)' }}>
                        âœš
                      </span>
                    </div>
                    <div className="network-desk-details">
                      <div className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                        <p className="mb-2"><strong className="text-[var(--color-text)]">{T.leadLabel}</strong> {region.lead}</p>
                        <p className="mb-4">{isZh ? region.descZh : (isAr ? region.descAr : region.descEn)}</p>
                        <div className="border-t border-[var(--color-border-light)] pt-3 mt-3">
                          <span className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-wider block mb-2">
                            {T.connLabel}
                          </span>
                          <div className="network-relations-wrap">
                            {region.connections.map(c => (
                              <span key={c} className="network-link-tag bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text-faint)]">{c}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Map SVG */}
            <div className="lg:col-span-7 h-[350px]">
              <svg width="100%" height="100%" viewBox="0 0 600 350" className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-lg">
                {/* Lines */}
                {lines.map((line, idx) => {
                  const fromNode = regionNodes.find(n => n.id === line.from);
                  const toNode = regionNodes.find(n => n.id === line.to);
                  const isActive = hoveredRegion === line.from || hoveredRegion === line.to;
                  return (
                    <line
                      key={idx}
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke={isActive ? 'var(--color-accent)' : 'var(--color-border)'}
                      strokeWidth={isActive ? 2 : 1.2}
                      strokeDasharray={isActive ? '5,5' : 'none'}
                      className="transition-all duration-300"
                      style={{
                        filter: isActive ? 'drop-shadow(0 0 6px var(--color-accent))' : 'none',
                        animation: isActive ? 'dashMove 2s linear infinite' : 'none'
                      }}
                    />
                  );
                })}
                
                {/* Nodes */}
                {regionNodes.map(node => {
                  const isActive = hoveredRegion === node.id;
                  return (
                    <g 
                      key={node.id} 
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredRegion(node.id)}
                      onMouseLeave={() => setHoveredRegion(null)}
                      onClick={() => setExpandedRegion(expandedRegion === node.id ? null : node.id)}
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isActive ? 9 : 6}
                        fill={isActive ? 'var(--color-accent)' : 'var(--color-bg)'}
                        stroke="var(--color-accent)"
                        strokeWidth={2}
                        className="transition-all duration-300"
                      />
                      <text
                        x={node.x}
                        y={node.y - 14}
                        textAnchor="middle"
                        fill={isActive ? 'var(--color-accent)' : 'var(--color-text-muted)'}
                        fontSize="9"
                        fontWeight="700"
                        letterSpacing="0.05em"
                        className="font-body transition-colors duration-300 uppercase"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* LLA Council / Leadership */}
      <section className="section bg-[var(--color-bg-surface)] border-b border-[var(--color-border)]" id="lla-leadership">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.leadEyebrow}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)]">{T.leadTitle}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>

          {/* Leaders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leaders.map((leader, index) => (
              <div key={index} className="bg-[var(--color-bg-card)] border border-[var(--color-border)] p-6 rounded-lg text-center hover:border-brand-gold transition-colors">
                <img 
                  src={leader.img} 
                  alt={leader.name} 
                  className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-brand-gold/30 mb-4" 
                />
                <h3 className="text-base font-heading font-bold text-[var(--color-text)] mb-1">{leader.name}</h3>
                <span className="text-[10px] text-brand-gold font-body uppercase font-semibold block mb-3">{leader.role}</span>
                <p className="text-[var(--color-text-muted)] text-xs leading-relaxed">{leader.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LLA Global Collaboration Connection Map Section */}
      <section className="section bg-[var(--color-bg)] border-b border-[var(--color-border)]" id="lla-collaboration">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: World Map */}
            <div className="lg:col-span-6">
              <GlobalCollaborationMap lang={lang} />
            </div>

            {/* Right Column: Statistics & Content */}
            <div className="lg:col-span-6">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
                {T.collEyebrow}
              </span>
              <h2 className="text-3xl font-heading font-bold text-[var(--color-text)] mb-6">
                {T.collTitle}
              </h2>
              <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-8">
                {T.collDesc}
              </p>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="stat-node">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-brand-gold">
                    <AnimatedCounter endValue="42" />
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mt-1">{T.statCountries}</div>
                </div>
                <div className="stat-node">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-brand-gold">
                    <AnimatedCounter endValue="300+" />
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mt-1">{T.statFirms}</div>
                </div>
                <div className="stat-node">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-brand-gold">
                    24/7
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mt-1">{T.statCoord}</div>
                </div>
                <div className="stat-node">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-brand-gold">
                    <AnimatedCounter endValue="98%" />
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mt-1">{T.statRecovery}</div>
                </div>
              </div>

              {/* Shine Sweep Button CTA */}
              <button 
                className="btn btn-primary bg-brand-gold text-brand-navy hover:bg-brand-gold/90 px-8 py-3 font-bold text-xs tracking-wider uppercase shine-sweep-btn"
                onClick={() => onNav('contact')}
              >
                {T.exploreBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LLA Register Form */}
      <section className="section bg-[var(--color-bg-surface)]" id="lla-form">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
            <div className="lg:col-span-6">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.registerEyebrow}</span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-[var(--color-text)]">{T.registerTitle}</h2>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
                {T.registerDesc1}
              </p>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                {T.registerDesc2}
              </p>
            </div>
            
            <div className="lg:col-span-6 bg-[var(--color-bg-card)] border border-[var(--color-border)] p-8 rounded-lg">
              <h3 className="text-xl font-heading font-bold text-[var(--color-text)] mb-2">{T.formHeader}</h3>
              <p className="text-xs text-[var(--color-text-muted)] mb-6">{T.formDesc}</p>
              
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-brand-gold text-4xl mb-4">âœ“</div>
                  <h4 className="text-lg font-heading font-bold text-[var(--color-text)] mb-2">{T.successHeader}</h4>
                  <p className="text-[var(--color-text-muted)] text-xs">{T.successDesc}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="flex flex-col gap-4 mb-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-[var(--color-text-muted)] font-bold" htmlFor="lla-name">{T.labelName}</label>
                      <input id="lla-name" className="form-input bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-2.5 text-xs text-[var(--color-text)] focus:border-brand-gold outline-none" type="text" required value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-[var(--color-text-muted)] font-bold" htmlFor="lla-email">{T.labelEmail}</label>
                      <input id="lla-email" className="form-input bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-2.5 text-xs text-[var(--color-text)] focus:border-brand-gold outline-none" type="email" required value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-[var(--color-text-muted)] font-bold" htmlFor="lla-company">{T.labelCompany}</label>
                      <input id="lla-company" className="form-input bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-2.5 text-xs text-[var(--color-text)] focus:border-brand-gold outline-none" type="text" required value={form.company} onChange={(e) => setForm(f => ({ ...f, company: e.target.value }))} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-[var(--color-text-muted)] font-bold" htmlFor="lla-country">{T.labelCountry}</label>
                      <input id="lla-country" className="form-input bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-2.5 text-xs text-[var(--color-text)] focus:border-brand-gold outline-none" type="text" required value={form.country} onChange={(e) => setForm(f => ({ ...f, country: e.target.value }))} />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy w-full py-2.5 text-xs font-bold uppercase tracking-wider">{T.submitBtn}</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}






