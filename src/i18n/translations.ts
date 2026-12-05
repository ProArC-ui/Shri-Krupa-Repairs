export type Language = 'en' | 'mr';

export const translations = {
  en: {
    brandName: 'SHRI KRUPA REPAIRS',
    brandSubtitle: 'Agricultural & Industrial Machinery',
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      onsite: 'On-site Repair',
      gallery: 'Gallery',
      contact: 'Contact',
      getService: 'Get Service',
    },
    hero: {
      badge: 'Workshop & On-Site Service Across Maharashtra',
      headlineStart: 'Reliable Machinery Repairs.',
      headlineAccent: 'Built on Trust.',
      subtext:
        'Professional repair and maintenance solutions for agricultural and special-purpose machinery. Workshop and on-site services across Maharashtra.',
      ctaPrimary: 'Request a Repair',
      ctaSecondary: 'Explore Services',
      pillars: [
        { title: 'Agricultural & Industrial', sub: 'Tillers, engines & stone cutters' },
        { title: 'Devgad Workshop', sub: 'Talebajar, Sindhudurg, MH' },
        { title: 'On-Site Support', sub: 'Service visits across Maharashtra' },
      ],
    },
    about: {
      badge: 'About Shri Krupa Repairs',
      titleStart: 'Your Machinery.',
      titleAccent: 'Our Responsibility.',
      description:
        'Shri Krupa Repairs provides repair and maintenance services for agricultural and special-purpose machinery. Whether a machine needs workshop attention or field-level troubleshooting, we focus on practical mechanical solutions that keep your equipment working reliably.',
      points: [
        'Dedicated repair and maintenance for agricultural machinery, including power tillers, weeders, and oil engines.',
        'Diagnostic and mechanical support for stone cutting machines and special-purpose industrial equipment.',
        'Workshop-based servicing at Talebajar, Devgad (provisional location) along with on-site repair support across Maharashtra.',
      ],
      locationLabel: 'Talebajar, Devgad, Sindhudurg, Maharashtra, India',
      locationNote:
        'Provisional workshop location — serving agricultural & industrial clients across Maharashtra.',
      ctaPrimary: 'Schedule an Enquiry',
      ctaSecondary: 'How On-Site Repair Works',
      foundersBadge: 'Leadership',
      foundersTitleStart: 'Meet Our',
      foundersTitleAccent: 'Founders',
      founderRole: 'Co-Founder & Owner',
      callNow: 'Call Now',
      foundersNames: {
        'vinod-wadaye': 'Vinod Arvind Wadaye',
        'shrikant-wadaye': 'Shrikant Arvind Wadaye',
      } as Record<string, string>,
    },
    services: {
      badge: 'Core Capabilities',
      titleStart: 'Machinery Repair &',
      titleAccent: 'Maintenance Services',
      subtitle:
        'Specialized workshop and on-site mechanical support for agricultural equipment, stationary engines, and industrial machinery.',
      enquirePrefix: 'Enquire for',
      items: {
        'power-tiller': {
          title: 'Power Tiller Repair',
          machineTypeValue: 'Power Tiller',
          description:
            'Engine diagnostics, gearbox servicing, clutch and belt replacement, and rotary tine assembly repairs for agricultural power tillers.',
        },
        weeder: {
          title: 'Weeder Repair',
          machineTypeValue: 'Weeder',
          description:
            'Carburetor cleaning, ignition troubleshooting, blade shaft alignment, and transmission repair for agricultural power weeders.',
        },
        'oil-engine': {
          title: 'Oil Engine Repair',
          machineTypeValue: 'Oil Engine',
          description:
            'Overhauling, fuel injection servicing, piston and liner replacement, and cooling system checks for stationary diesel oil engines.',
        },
        'special-purpose': {
          title: 'Special Purpose Machine Repair',
          machineTypeValue: 'Special-Purpose Machine',
          description:
            'Mechanical fault finding, bearing and shaft replacement, drive alignment, and custom assembly repair for special-purpose machines.',
        },
        'stone-cutting': {
          title: 'Stone Cutting Machine Repair',
          machineTypeValue: 'Stone Cutting Machine',
          description:
            'Spindle bearing servicing, guide rail alignment, motor and belt drive repairs, and structural checks for stone cutting machinery.',
        },
        'machinery-maintenance': {
          title: 'Machinery Maintenance',
          machineTypeValue: 'General Machinery Maintenance',
          description:
            'Scheduled servicing, lubrication, fastener torque checks, wear-part inspection, and preventive maintenance to reduce downtime.',
        },
      } as Record<string, { title: string; machineTypeValue: string; description: string }>,
    },
    onsite: {
      badge: 'Maharashtra Field Service',
      titleStart: 'Expert Repairs.',
      titleAccent: 'At Your Location.',
      description:
        "Can't bring your machinery to our workshop? Request on-site repair and maintenance services across Maharashtra.",
      note: 'On-site visits are coordinated based on machine type, fault details, and schedule availability for your district in Maharashtra.',
      whatsappLabel: 'WhatsApp',
      fillForm: 'Fill Enquiry Form',
      steps: [
        { title: 'Contact us', detail: 'Reach out via WhatsApp, phone, or the repair enquiry form.' },
        {
          title: 'Explain the machinery problem',
          detail: 'Share the machine type, symptoms, and any fault details or photos.',
        },
        {
          title: 'Share your location',
          detail: 'Provide your district and village or site location in Maharashtra.',
        },
        {
          title: 'Discuss service availability',
          detail: 'We review the issue and confirm schedule feasibility for your area.',
        },
        {
          title: 'Arrange the repair visit',
          detail: 'Once confirmed, we coordinate the on-site inspection and repair.',
        },
      ],
    },
    whyUs: {
      eyebrow: 'Practical Reliability',
      titleStart: 'Why Work With',
      titleAccent: 'Shri Krupa Repairs',
      features: [
        {
          title: 'Multiple Machinery Repair Services',
          description:
            'Support for power tillers, weeders, stationary oil engines, stone cutting machines, and special-purpose equipment under one roof.',
        },
        {
          title: 'Workshop Repair Support',
          description:
            'Structured workshop diagnostics, disassembly, part replacement, and mechanical assembly at our Devgad workshop.',
        },
        {
          title: 'On-site Service Across Maharashtra',
          description:
            'Field repair coordination for heavy or immobile agricultural and industrial machinery across districts in Maharashtra.',
        },
        {
          title: 'Maintenance Solutions',
          description:
            'Routine inspection, lubrication, alignment, and preventive upkeep designed to reduce unexpected breakdowns during peak work.',
        },
        {
          title: 'Direct Customer Communication',
          description:
            'Clear discussion of the machine issue, repair scope, and service availability directly with the workshop team.',
        },
      ],
    },
    gallery: {
      badge: 'Machinery & Workshop',
      titleStart: 'Machinery',
      titleAccent: 'Gallery',
      demoNote:
        'Representative demo machinery visuals shown below. Actual workshop and field photographs will replace these once provided.',
      categories: {
        All: 'All',
        'Agricultural Machinery': 'Agricultural Machinery',
        'Engine Repairs': 'Engine Repairs',
        'Special Purpose Machines': 'Special Purpose Machines',
        'Stone Cutting Machines': 'Stone Cutting Machines',
        Workshop: 'Workshop',
      } as Record<string, string>,
      items: {
        'gal-1': {
          title: 'Power Tiller Servicing Bay',
          caption: 'Illustrative demo image — Power tiller gearbox and rotary tiller servicing.',
        },
        'gal-2': {
          title: 'Rotary Power Weeder',
          caption: 'Illustrative demo image — Weeder tine assembly and transmission check.',
        },
        'gal-3': {
          title: 'Stationary Diesel Oil Engine',
          caption: 'Illustrative demo image — Stationary oil engine overhaul and fuel line service.',
        },
        'gal-4': {
          title: 'Special-Purpose Drive Assembly',
          caption: 'Illustrative demo image — Custom industrial machine pulley and bearing alignment.',
        },
        'gal-5': {
          title: 'Industrial Stone Cutting Saw',
          caption: 'Illustrative demo image — Stone cutting machine spindle and rail maintenance.',
        },
        'gal-6': {
          title: 'Workshop Bench & Gear Inspection',
          caption:
            'Illustrative demo image — Precision measurement and gearbox component inspection.',
        },
      } as Record<string, { title: string; caption: string }>,
    },
    form: {
      eyebrow: 'WhatsApp-Ready Enquiry',
      titleStart: 'Request a',
      titleAccent: 'Machinery Repair',
      subtitle:
        'Share your machine details and location below. Submitting prepares a structured repair enquiry ready to send directly via WhatsApp.',
      servicePreference: 'Service Preference',
      workshopMode: 'Workshop Repair',
      onsiteMode: 'On-site Repair',
      customerName: 'Customer Name',
      customerNamePlaceholder: 'Enter your full name…',
      phoneNumber: 'Mobile Number',
      phonePlaceholder: '10-digit Indian mobile number…',
      district: 'District (Maharashtra)',
      villageLocation: 'Village / Town / Location',
      villagePlaceholder: 'e.g., Devgad, Kankavli, Ratnagiri…',
      machineType: 'Machine Type',
      problemDescription: 'Problem Description',
      problemPlaceholder:
        'Describe the machine issue, noise, starting trouble, or parts needed…',
      machinePhoto: 'Machine Photo',
      optional: '(Optional)',
      photoHint:
        'Select a photo of the machine or fault area (you can attach it directly in WhatsApp chat after opening).',
      photoReady: 'Ready to attach in WhatsApp chat.',
      whatsappRecipient: 'Send WhatsApp Enquiry To',
      submitBtn: 'Prepare & Send via WhatsApp',
      summaryTitle: 'Enquiry Prepared for WhatsApp',
      summaryHint:
        'If WhatsApp did not open automatically, use the button below or copy your enquiry details.',
      copyBtn: 'Copy Enquiry Text',
      copiedBtn: 'Copied!',
      errors: {
        name: 'Please enter your name (at least 2 characters).',
        phoneRequired: 'Please enter your mobile number.',
        phoneInvalid:
          'Enter a valid 10-digit Indian mobile number (starting with 6, 7, 8, or 9).',
        district: 'Please select your district.',
        village: 'Please enter your village, town, or site location.',
        machine: 'Please select the machine type.',
        problem: 'Please describe the machinery issue (at least 10 characters).',
      },
    },
    contact: {
      eyebrow: 'Get in Touch',
      titleStart: 'Workshop &',
      titleAccent: 'Contact Details',
      subtitle:
        'Reach out to discuss workshop repairs in Devgad or on-site machinery service across Maharashtra.',
      businessLabel: 'Business',
      coverageLabel: 'Service Coverage:',
      coverageValue: 'Maharashtra',
      hoursLabel: 'Business Hours',
      hoursPending: 'To be confirmed',
      callPrefix: 'Call',
      whatsappPrefix: 'WhatsApp',
      mapPreview: 'Area preview: Talebajar, Devgad, Sindhudurg (provisional)',
      openMaps: 'Open in Google Maps',
    },
    footer: {
      description:
        'Agricultural and industrial machinery repair and maintenance services. Workshop support in Devgad, Sindhudurg and on-site service across Maharashtra.',
      provisionalTag: '(Provisional workshop location)',
      navHeading: 'Navigation',
      channelsHeading: 'Service Channels',
      requestRepair: 'Request a Repair',
      copyrightSuffix: 'Serving agricultural & industrial machinery across Maharashtra.',
      configNote: 'Workshop address & contact numbers configurable via central config.',
    },
    floatingWa: {
      label: 'WhatsApp Enquiry',
      selectTitle: 'Select WhatsApp Number',
    },
  },
  mr: {
    brandName: 'श्री कृपा रिपेअर्स',
    brandSubtitle: 'कृषी आणि औद्योगिक मशिनरी दुरुस्ती',
    nav: {
      home: 'मुख्यपृष्ठ',
      about: 'आमच्याबद्दल',
      services: 'सेवा',
      onsite: 'जागेवर दुरुस्ती',
      gallery: 'गॅलरी',
      contact: 'संपर्क',
      getService: 'सेवा मिळवा',
    },
    hero: {
      badge: 'संपूर्ण महाराष्ट्रात वर्कशॉप व जागेवर सेवा',
      headlineStart: 'विश्वसनीय मशिनरी दुरुस्ती.',
      headlineAccent: 'विश्वासावर आधारित.',
      subtext:
        'कृषी आणि विशेष औद्योगिक मशिनरीसाठी व्यावसायिक दुरुस्ती व देखभाल सेवा. संपूर्ण महाराष्ट्रात वर्कशॉप व जागेवर (ऑन-साइट) सेवा उपलब्ध.',
      ctaPrimary: 'दुरुस्तीची विनंती करा',
      ctaSecondary: 'सेवा पहा',
      pillars: [
        { title: 'कृषी व औद्योगिक', sub: 'पॉवर टिलर, इंजिन व स्टोन कटर' },
        { title: 'देवगड वर्कशॉप', sub: 'तळेबाजार, सिंधुदुर्ग, महाराष्ट्र' },
        { title: 'जागेवर सेवा', sub: 'संपूर्ण महाराष्ट्रात सेवा उपलब्ध' },
      ],
    },
    about: {
      badge: 'श्री कृपा रिपेअर्स बद्दल',
      titleStart: 'तुमची मशिनरी.',
      titleAccent: 'आमची जबाबदारी.',
      description:
        'श्री कृपा रिपेअर्स कृषी आणि विशेष उद्देशाच्या मशिनरीसाठी दुरुस्ती व देखभाल सेवा पुरवते. मशीन वर्कशॉपमध्ये दुरुस्त करायची असो किंवा शेतावर/साइटवर तपासणी करायची असो, तुमची उपकरणे सुरळीत चालू राहण्यासाठी आम्ही अचूक यांत्रिक सेवा देतो.',
      points: [
        'पॉवर टिलर, वीडर आणि ऑइल इंजिन यांसारख्या कृषी मशिनरीची विशेष दुरुस्ती व देखभाल.',
        'स्टोन कटिंग मशीन आणि विशेष औद्योगिक उपकरणांसाठी यांत्रिक तपासणी व दुरुस्ती सेवा.',
        'तळेबाजार, देवगड (तात्पुरते ठिकाण) येथे वर्कशॉप सेवा तसेच संपूर्ण महाराष्ट्रात जागेवर दुरुस्ती सहाय्य.',
      ],
      locationLabel: 'तळेबाजार, देवगड, सिंधुदुर्ग, महाराष्ट्र, भारत',
      locationNote:
        'तात्पुरते वर्कशॉप ठिकाण — संपूर्ण महाराष्ट्रातील कृषी व औद्योगिक ग्राहकांसाठी सेवा.',
      ctaPrimary: 'चौकशी नोंदवा',
      ctaSecondary: 'जागेवर दुरुस्ती कशी होते?',
      foundersBadge: 'नेतृत्व',
      foundersTitleStart: 'आमचे',
      foundersTitleAccent: 'संस्थापक',
      founderRole: 'सह-संस्थापक व मालक',
      callNow: 'आता कॉल करा',
      foundersNames: {
        'vinod-wadaye': 'विनोद अरविंद वाडये',
        'shrikant-wadaye': 'श्रीकांत अरविंद वाडये',
      } as Record<string, string>,
    },
    services: {
      badge: 'प्रमुख सेवा',
      titleStart: 'मशिनरी दुरुस्ती व',
      titleAccent: 'देखभाल सेवा',
      subtitle:
        'कृषी अवजारे, स्थिर इंजिन आणि औद्योगिक मशिनरीसाठी विशेष वर्कशॉप व जागेवर यांत्रिक सहाय्य.',
      enquirePrefix: 'चौकशी करा:',
      items: {
        'power-tiller': {
          title: 'पॉवर टिलर दुरुस्ती',
          machineTypeValue: 'Power Tiller',
          description:
            'कृषी पॉवर टिलरसाठी इंजिन तपासणी, गिअरबॉक्स सर्व्हिसिंग, क्लच व बेल्ट बदलणे आणि रोटरी ब्लेड असेंब्ली दुरुस्ती.',
        },
        weeder: {
          title: 'वीडर दुरुस्ती',
          machineTypeValue: 'Weeder',
          description:
            'कृषी पॉवर वीडरसाठी कार्ब्युरेटर स्वच्छता, इग्निशन तपासणी, ब्लेड शाफ्ट अलाइनमेंट आणि ट्रान्समिशन दुरुस्ती.',
        },
        'oil-engine': {
          title: 'ऑइल इंजिन दुरुस्ती',
          machineTypeValue: 'Oil Engine',
          description:
            'स्थिर डिझेल ऑइल इंजिनचे ओव्हरहॉलिंग, फ्युएल इंजेक्शन सर्व्हिसिंग, पिस्टन व लाइनर बदलणे आणि कूलिंग सिस्टम तपासणी.',
        },
        'special-purpose': {
          title: 'विशेष मशिनरी दुरुस्ती',
          machineTypeValue: 'Special-Purpose Machine',
          description:
            'विशेष औद्योगिक मशिनरीसाठी यांत्रिक बिघाड शोधणे, बेअरिंग व शाफ्ट बदलणे, ड्राइव्ह अलाइनमेंट आणि कस्टम दुरुस्ती.',
        },
        'stone-cutting': {
          title: 'स्टोन कटिंग मशीन दुरुस्ती',
          machineTypeValue: 'Stone Cutting Machine',
          description:
            'स्टोन कटिंग मशीनसाठी स्पिंडल बेअरिंग सर्व्हिसिंग, गाइड रेल अलाइनमेंट, मोटर व बेल्ट ड्राइव्ह दुरुस्ती.',
        },
        'machinery-maintenance': {
          title: 'मशिनरी देखभाल',
          machineTypeValue: 'General Machinery Maintenance',
          description:
            'नियमित सर्व्हिसिंग, ऑइलिंग-ग्रीसिंग, बोल्ट टॉर्क तपासणी आणि संभाव्य बिघाड टाळण्यासाठी प्रतिबंधात्मक देखभाल.',
        },
      } as Record<string, { title: string; machineTypeValue: string; description: string }>,
    },
    onsite: {
      badge: 'महाराष्ट्र फील्ड सर्व्हिस',
      titleStart: 'तज्ज्ञ दुरुस्ती.',
      titleAccent: 'तुमच्या जागेवर.',
      description:
        'तुमची मशिनरी आमच्या वर्कशॉपपर्यंत आणणे शक्य नाही का? संपूर्ण महाराष्ट्रात जागेवर दुरुस्ती व देखभाल सेवेसाठी विनंती करा.',
      note: 'मशीनचा प्रकार, बिघाडाचा तपशील आणि तुमच्या जिल्ह्यातील वेळेच्या उपलब्धतेनुसार जागेवर सेवा नियोजित केली जाते.',
      whatsappLabel: 'व्हॉट्सॲप',
      fillForm: 'चौकशी फॉर्म भरा',
      steps: [
        { title: 'आमच्याशी संपर्क साधा', detail: 'व्हॉट्सॲप, फोन किंवा दुरुस्ती फॉर्मद्वारे संपर्क करा.' },
        {
          title: 'मशीनची समस्या सांगा',
          detail: 'मशीनचा प्रकार, बिघाडाची लक्षणे आणि शक्य असल्यास फोटो शेअर करा.',
        },
        {
          title: 'तुमचे ठिकाण कळवा',
          detail: 'महाराष्ट्रातील तुमचा जिल्हा आणि गाव किंवा कामाचे ठिकाण सांगा.',
        },
        {
          title: 'सेवेची उपलब्धता तपासा',
          detail: 'समस्या पाहून तुमच्या भागासाठी उपलब्ध वेळ निश्चित केली जाते.',
        },
        {
          title: 'दुरुस्ती भेट निश्चित करा',
          detail: 'तपशील निश्चित झाल्यानंतर जागेवर तपासणी व दुरुस्तीची वेळ ठरवली जाते.',
        },
      ],
    },
    whyUs: {
      eyebrow: 'व्यावहारिक विश्वासार्हता',
      titleStart: 'का निवडावे',
      titleAccent: 'श्री कृपा रिपेअर्स',
      features: [
        {
          title: 'विविध मशिनरी दुरुस्ती सेवा',
          description:
            'पॉवर टिलर, वीडर, ऑइल इंजिन, स्टोन कटिंग मशीन आणि विशेष उपकरणांसाठी एकाच ठिकाणी सेवा.',
        },
        {
          title: 'वर्कशॉप दुरुस्ती सहाय्य',
          description:
            'देवगड वर्कशॉपमध्ये मशीनची अचूक तपासणी, भाग बदलणे आणि यांत्रिक जुळवणी.',
        },
        {
          title: 'संपूर्ण महाराष्ट्रात जागेवर सेवा',
          description:
            'महाराष्ट्रातील विविध जिल्ह्यांमध्ये जड किंवा हलवता न येणाऱ्या मशिनरीसाठी जागेवर दुरुस्ती नियोजन.',
        },
        {
          title: 'प्रतिबंधात्मक देखभाल सेवा',
          description:
            'कामाच्या हंगामात मशीन बंद पडू नये म्हणून नियमित तपासणी, ऑइलिंग आणि अलाइनमेंट.',
        },
        {
          title: 'थेट ग्राहक संवाद',
          description:
            'मशीनच्या समस्येबाबत, दुरुस्तीच्या कामाबाबत आणि वेळेबाबत वर्कशॉप टीमशी थेट स्पष्ट चर्चा.',
        },
      ],
    },
    gallery: {
      badge: 'मशिनरी व वर्कशॉप',
      titleStart: 'मशिनरी',
      titleAccent: 'गॅलरी',
      demoNote:
        'खाली प्रातिनिधिक डेमो छायाचित्रे दाखवली आहेत. प्रत्यक्ष वर्कशॉप व कामाचे फोटो उपलब्ध झाल्यावर ते येथे जोडले जातील.',
      categories: {
        All: 'सर्व',
        'Agricultural Machinery': 'कृषी मशिनरी',
        'Engine Repairs': 'इंजिन दुरुस्ती',
        'Special Purpose Machines': 'विशेष मशीन्स',
        'Stone Cutting Machines': 'स्टोन कटिंग मशीन्स',
        Workshop: 'वर्कशॉप',
      } as Record<string, string>,
      items: {
        'gal-1': {
          title: 'पॉवर टिलर सर्व्हिसिंग',
          caption: 'प्रातिनिधिक डेमो फोटो — पॉवर टिलर गिअरबॉक्स आणि रोटरी सर्व्हिसिंग.',
        },
        'gal-2': {
          title: 'रोटरी पॉवर वीडर',
          caption: 'प्रातिनिधिक डेमो फोटो — वीडर ब्लेड आणि ट्रान्समिशन तपासणी.',
        },
        'gal-3': {
          title: 'स्थिर डिझेल ऑइल इंजिन',
          caption: 'प्रातिनिधिक डेमो फोटो — ऑइल इंजिन ओव्हरहॉल आणि फ्युएल लाइन सेवा.',
        },
        'gal-4': {
          title: 'विशेष औद्योगिक असेंब्ली',
          caption: 'प्रातिनिधिक डेमो फोटो — औद्योगिक मशीन पुली व बेअरिंग अलाइनमेंट.',
        },
        'gal-5': {
          title: 'औद्योगिक स्टोन कटिंग मशीन',
          caption: 'प्रातिनिधिक डेमो फोटो — स्टोन कटिंग मशीन स्पिंडल व रेल देखभाल.',
        },
        'gal-6': {
          title: 'वर्कशॉप गिअर तपासणी',
          caption: 'प्रातिनिधिक डेमो फोटो — अचूक मोजमाप आणि गिअरबॉक्स भागांची तपासणी.',
        },
      } as Record<string, { title: string; caption: string }>,
    },
    form: {
      eyebrow: 'व्हॉट्सॲप चौकशी फॉर्म',
      titleStart: 'मशिनरी दुरुस्ती',
      titleAccent: 'विनंती नोंदवा',
      subtitle:
        'तुमच्या मशीनचा तपशील आणि ठिकाण खाली भरा. सबमिट केल्यावर व्हॉट्सॲपवर पाठवण्यासाठी संदेश तयार होईल.',
      servicePreference: 'सेवेचा प्रकार',
      workshopMode: 'वर्कशॉप दुरुस्ती',
      onsiteMode: 'जागेवर दुरुस्ती',
      customerName: 'ग्राहकाचे नाव',
      customerNamePlaceholder: 'तुमचे पूर्ण नाव लिहा…',
      phoneNumber: 'मोबाईल नंबर',
      phonePlaceholder: '१० अंकी भारतीय मोबाईल नंबर…',
      district: 'जिल्हा (महाराष्ट्र)',
      villageLocation: 'गाव / शहर / ठिकाण',
      villagePlaceholder: 'उदा. देवगड, कणकवली, रत्नागिरी…',
      machineType: 'मशीनचा प्रकार',
      problemDescription: 'समस्येचे वर्णन',
      problemPlaceholder: 'मशीनमधील बिघाड, आवाज किंवा लागणारे भाग याबद्दल लिहा…',
      machinePhoto: 'मशीनचा फोटो',
      optional: '(ऐच्छिक)',
      photoHint:
        'मशीनचा किंवा बिघाड झालेल्या भागाचा फोटो निवडा (व्हॉट्सॲप चॅट उघडल्यानंतर थेट पाठवता येईल).',
      photoReady: 'व्हॉट्सॲप चॅटमध्ये जोडण्यासाठी तयार.',
      whatsappRecipient: 'कोणत्या व्हॉट्सॲपवर पाठवायचे',
      submitBtn: 'व्हॉट्सॲपवर संदेश तयार करा व पाठवा',
      summaryTitle: 'व्हॉट्सॲपसाठी चौकशी संदेश तयार आहे',
      summaryHint:
        'व्हॉट्सॲप आपोआप न उघडल्यास खालील बटण वापरा किंवा संदेश कॉपी करा.',
      copyBtn: 'संदेश कॉपी करा',
      copiedBtn: 'कॉपी झाले!',
      errors: {
        name: 'कृपया तुमचे नाव लिहा (किमान २ अक्षरे).',
        phoneRequired: 'कृपया तुमचा मोबाईल नंबर लिहा.',
        phoneInvalid: 'कृपया वैध १० अंकी भारतीय मोबाईल नंबर लिहा (६, ७, ८ किंवा ९ ने सुरू होणारा).',
        district: 'कृपया तुमचा जिल्हा निवडा.',
        village: 'कृपया तुमचे गाव, शहर किंवा ठिकाण लिहा.',
        machine: 'कृपया मशीनचा प्रकार निवडा.',
        problem: 'कृपया मशीनच्या समस्येचे वर्णन लिहा (किमान १० अक्षरे).',
      },
    },
    contact: {
      eyebrow: 'संपर्क साधा',
      titleStart: 'वर्कशॉप व',
      titleAccent: 'संपर्क तपशील',
      subtitle:
        'देवगड येथील वर्कशॉप दुरुस्ती किंवा संपूर्ण महाराष्ट्रातील जागेवर सेवेसाठी संपर्क करा.',
      businessLabel: 'व्यवसाय',
      coverageLabel: 'सेवा क्षेत्र:',
      coverageValue: 'महाराष्ट्र',
      hoursLabel: 'कामाची वेळ',
      hoursPending: 'निश्चित करायची आहे',
      callPrefix: 'कॉल',
      whatsappPrefix: 'व्हॉट्सॲप',
      mapPreview: 'परिसर नकाशा: तळेबाजार, देवगड, सिंधुदुर्ग (तात्पुरते)',
      openMaps: 'Google Maps मध्ये पहा',
    },
    footer: {
      description:
        'कृषी आणि औद्योगिक मशिनरी दुरुस्ती व देखभाल सेवा. देवगड, सिंधुदुर्ग येथे वर्कशॉप आणि संपूर्ण महाराष्ट्रात जागेवर सेवा.',
      provisionalTag: '(तात्पुरते वर्कशॉप ठिकाण)',
      navHeading: 'नेव्हिगेशन',
      channelsHeading: 'संपर्क माध्यमे',
      requestRepair: 'दुरुस्तीची विनंती करा',
      copyrightSuffix: 'संपूर्ण महाराष्ट्रात कृषी व औद्योगिक मशिनरी सेवा.',
      configNote: 'वर्कशॉप पत्ता व संपर्क क्रमांक सेंट्रल कॉन्फिगद्वारे बदलता येतात.',
    },
    floatingWa: {
      label: 'व्हॉट्सॲप चौकशी',
      selectTitle: 'व्हॉट्सॲप नंबर निवडा',
    },
  },
} as const;
