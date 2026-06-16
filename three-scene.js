/* ============================================
   LearnUpNepal - Three.js Scene Manager
   Handles all 3D scenes for different pages
   ============================================ */

class ThreeSceneManager {
  constructor(container) {
    this.container = container;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.objects = [];
    this.particles = [];
    this.animationId = null;
    this.isInitialized = false;
    this.mouse = new THREE.Vector2(0, 0);
    this.mouseTarget = new THREE.Vector2(0, 0);
    this.scrollOffset = 0;
    this.clock = null;
    this.lightSources = [];
    this.onPointerMoveHandler = null;
    this.onScrollHandler = null;

    this.init();
  }

  init() {
    try {
      // Scene setup
      this.scene = new THREE.Scene();
      this.scene.background = null;
      this.scene.fog = new THREE.FogExp2(0x000000, 0.0008);

      // Camera setup
      const width = this.container.clientWidth;
      const height = this.container.clientHeight;
      this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 10000);
      this.camera.position.z = 50;

      // Renderer setup
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        precision: 'lowp',
        powerPreference: 'high-performance'
      });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      this.renderer.shadowMap.enabled = true;
      this.container.appendChild(this.renderer.domElement);

      this.clock = new THREE.Clock();

      // Lighting setup
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
      this.scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
      directionalLight.position.set(45, 50, 40);
      directionalLight.castShadow = true;
      directionalLight.shadow.mapSize.width = 1024;
      directionalLight.shadow.mapSize.height = 1024;
      directionalLight.shadow.camera.far = 500;
      this.scene.add(directionalLight);
      this.lightSources.push(directionalLight);

      const pointLight = new THREE.PointLight(0xd4af37, 0.4, 120, 2);
      pointLight.position.set(-30, 35, 30);
      this.scene.add(pointLight);
      this.lightSources.push(pointLight);

      const glowLight = new THREE.PointLight(0xffd700, 0.3, 180, 2);
      glowLight.position.set(0, 60, 0);
      this.scene.add(glowLight);
      this.lightSources.push(glowLight);

      window.addEventListener('resize', () => this.onWindowResize());

      this.isInitialized = true;
      console.log('Three.js Scene initialized successfully');
    } catch (error) {
      console.error('Error initializing Three.js scene:', error);
      this.createFallbackScene();
    }
  }

  createFallbackScene() {
    console.log('Creating fallback scene');
    this.isInitialized = false;
  }

  createHomeScene() {
    this.clearScene();

    this.createEducationWorld();
    // Create stars field
    this.createStarfield();

    // Create floating books
    this.createFloatingBooks();

    // Create floating laptops
    this.createFloatingLaptops();

    // Create floating graduation caps
    this.createGraduationCaps();

    // Create floating glowing orbs
    this.createLearningOrbs();

    // Create animated diploma ribbons
    this.createDiplomas();

    // Create glowing ribbon streams
    this.createRibbonPaths();

    // Create premium halo rings
    this.createPremiumRings();

    // Create moving light beams
    this.createLightStreams();
    this.createFloatingComets();

    // Add wide glow planes and aurora ribbon motion
    this.createGlowPlanes();
    this.createAuroraRibbons();
    this.createSparkClusters();

    // Create particles
    this.createParticles(260);

    // Start animation loop
    this.animate();
  }

  createCoursesScene() {
    this.clearScene();

    this.createCoursesEnvironment();
    // Create floating course cards
    this.createFloatingCourseCards();

    // Create particles
    this.createParticles(150);

    // Add background elements
    this.createBackgroundSpheres();

    this.animate();
  }

  createAboutScene() {
    this.clearScene();

    // Create timeline elements
    this.createTimelineObjects();

    // Create floating achievements
    this.createAchievementObjects();

    // Create particles
    this.createParticles(150);

    this.animate();
  }

  createPricingScene() {
    this.clearScene();

    // Create 3D pricing cards
    this.createPricingObjects();

    // Create particles
    this.createParticles(100);

    // Create background elements
    this.createBackgroundSpheres();

    this.animate();
  }

  createContactScene() {
    this.clearScene();

    // Create environment
    this.createContactEnvironment();
    this.createFloatingContactCards();

    // Create particles
    this.createParticles(200);

    this.animate();
  }

  createAuthScene() {
    this.clearScene();

    // Create ambient objects
    this.createAmbientObjects();

    // Create particles
    this.createParticles(150);

    this.animate();
  }

  createDashboardScene() {
    this.clearScene();

    // Create analytics objects
    this.createAnalyticsObjects();
    this.createDashboardRings();

    // Create particles
    this.createParticles(100);

    this.animate();
  }

  // ============================================
  // GEOMETRY CREATION METHODS
  // ============================================

  createFloatingBooks() {
    const bookGeometry = new THREE.BoxGeometry(4, 6, 1.5);
    const colors = [0xd4af37, 0xff6b9d, 0xc44569, 0x2e86ab, 0xa23b72];

    for (let i = 0; i < 5; i++) {
      const material = new THREE.MeshStandardMaterial({
        color: colors[i],
        metalness: 0.6,
        roughness: 0.4,
        emissive: colors[i],
        emissiveIntensity: 0.2
      });

      const book = new THREE.Mesh(bookGeometry, material);
      book.position.set(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 50
      );
      book.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      book.userData = {
        type: 'book',
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.01,
          y: (Math.random() - 0.5) * 0.01,
          z: (Math.random() - 0.5) * 0.01
        },
        floatSpeed: 0.002 + Math.random() * 0.002,
        floatRange: 10 + Math.random() * 10,
        startY: book.position.y
      };

      this.scene.add(book);
      this.objects.push(book);
    }
  }

  createFloatingLaptops() {
    const laptopWidth = 8;
    const laptopHeight = 0.5;
    const laptopDepth = 5;

    for (let i = 0; i < 4; i++) {
      // Laptop body
      const bodyGeometry = new THREE.BoxGeometry(laptopWidth, laptopHeight, laptopDepth);
      const material = new THREE.MeshStandardMaterial({
        color: 0x1a3a52,
        metalness: 0.8,
        roughness: 0.2
      });

      const laptop = new THREE.Mesh(bodyGeometry, material);
      laptop.position.set(
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 40
      );

      laptop.userData = {
        type: 'laptop',
        rotationSpeed: (Math.random() - 0.5) * 0.005,
        floatSpeed: 0.001 + Math.random() * 0.002,
        startY: laptop.position.y
      };

      this.scene.add(laptop);
      this.objects.push(laptop);
    }
  }

  createGraduationCaps() {
    const capGeometry = new THREE.ConeGeometry(3, 2, 8);
    const colors = [0xd4af37, 0xffd700, 0xffed4e];

    for (let i = 0; i < 4; i++) {
      const material = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        metalness: 0.7,
        roughness: 0.3,
        emissive: colors[i % colors.length],
        emissiveIntensity: 0.15
      });

      const cap = new THREE.Mesh(capGeometry, material);
      cap.position.set(
        (Math.random() - 0.5) * 90,
        (Math.random() - 0.5) * 90,
        (Math.random() - 0.5) * 45
      );
      cap.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      cap.userData = {
        type: 'cap',
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.015,
          y: (Math.random() - 0.5) * 0.015,
          z: (Math.random() - 0.5) * 0.015
        },
        floatSpeed: 0.002 + Math.random() * 0.002,
        startY: cap.position.y
      };

      this.scene.add(cap);
      this.objects.push(cap);
    }
  }

  createLearningOrbs() {
    for (let i = 0; i < 5; i++) {
      const orbMaterial = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(0.1 + i * 0.08, 0.7, 0.5),
        metalness: 0.8,
        roughness: 0.2,
        emissive: new THREE.Color().setHSL(0.1 + i * 0.08, 0.9, 0.6),
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.85
      });

      const orb = new THREE.Mesh(new THREE.SphereGeometry(3 + Math.random() * 2, 24, 24), orbMaterial);
      orb.position.set(
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 70,
        (Math.random() - 0.5) * 40
      );

      orb.userData = {
        type: 'orb',
        rotationSpeed: { x: 0.004, y: 0.006, z: 0.003 },
        floatSpeed: 0.8 + Math.random() * 0.6,
        floatRange: 7 + Math.random() * 6,
        startY: orb.position.y
      };

      this.scene.add(orb);
      this.objects.push(orb);
    }
  }

  createDiplomas() {
    const diplomaGeometry = new THREE.BoxGeometry(6, 1.2, 3);
    for (let i = 0; i < 4; i++) {
      const material = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.5,
        roughness: 0.25,
        emissive: 0xd4af37,
        emissiveIntensity: 0.15,
        transparent: true,
        opacity: 0.95
      });

      const diploma = new THREE.Mesh(diplomaGeometry, material);
      diploma.position.set(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 50
      );
      diploma.rotation.set(
        Math.random() * 0.4 - 0.2,
        Math.random() * 0.6 - 0.3,
        Math.random() * 0.4 - 0.2
      );

      diploma.userData = {
        type: 'diploma',
        rotationSpeed: { x: 0.004, y: 0.005, z: 0.003 },
        floatSpeed: 0.9 + Math.random() * 0.5,
        floatRange: 8 + Math.random() * 5,
        startY: diploma.position.y
      };

      this.scene.add(diploma);
      this.objects.push(diploma);
    }
  }

  createRibbonPaths() {
    for (let i = 0; i < 3; i++) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-40 + i * 35, -8, -20),
        new THREE.Vector3(-20 + i * 40, 15, -10),
        new THREE.Vector3(0 + i * 10, 8, 15),
        new THREE.Vector3(20 + i * 10, -6, 30)
      ]);

      const geometry = new THREE.TubeGeometry(curve, 60, 0.7, 12, false);
      const material = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.5,
        roughness: 0.2,
        emissive: 0xfff1a8,
        emissiveIntensity: 0.25,
        transparent: true,
        opacity: 0.55
      });

      const ribbon = new THREE.Mesh(geometry, material);
      ribbon.userData = {
        type: 'ribbon',
        rotationSpeed: 0.002
      };

      this.scene.add(ribbon);
      this.objects.push(ribbon);
    }
  }

  createPremiumRings() {
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(18 + i * 6, 0.5 + i * 0.2, 16, 80),
        new THREE.MeshStandardMaterial({
          color: 0xd4af37,
          metalness: 0.3,
          roughness: 0.15,
          emissive: 0xfff1a8,
          emissiveIntensity: 0.18,
          transparent: true,
          opacity: 0.6
        })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, -8, -5 - i * 8);
      ring.userData = {
        type: 'premiumRing',
        rotationSpeed: 0.003 + i * 0.001
      };
      this.scene.add(ring);
      this.objects.push(ring);
    }
  }

  createLightStreams() {
    for (let i = 0; i < 4; i++) {
      const geometry = new THREE.CylinderGeometry(0.15, 0.15, 60, 10, 1, true);
      const material = new THREE.MeshStandardMaterial({
        color: 0xffe8a1,
        emissive: 0xffe8a1,
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.15,
        side: THREE.DoubleSide
      });
      const beam = new THREE.Mesh(geometry, material);
      beam.position.set(-50 + i * 33, 5, -15 + i * 15);
      beam.rotation.z = Math.PI / 2;
      beam.userData = {
        type: 'lightStream',
        floatSpeed: 0.4 + i * 0.1,
        startY: beam.position.y,
        hueShift: i * 0.08
      };
      this.scene.add(beam);
      this.objects.push(beam);
    }
  }

  createFloatingComets() {
    for (let i = 0; i < 5; i++) {
      const material = new THREE.MeshStandardMaterial({
        color: 0xfff6d4,
        emissive: 0xfff4b8,
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 0.88,
        roughness: 0.2,
        metalness: 0.5
      });

      const comet = new THREE.Mesh(new THREE.SphereGeometry(1.6 + Math.random() * 0.8, 16, 16), material);
      comet.position.set(-120 + i * 60, 24 + Math.random() * 18, -18 + i * 15);
      comet.userData = {
        type: 'comet',
        speed: 0.24 + Math.random() * 0.16,
        drift: 1.2 + Math.random() * 0.8,
        startX: comet.position.x,
        offsetY: comet.position.y
      };

      this.scene.add(comet);
      this.objects.push(comet);
    }
  }

  createGlowPlanes() {
    const planeMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      emissive: 0xffe8a1,
      emissiveIntensity: 0.1,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    for (let i = 0; i < 3; i++) {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(100, 40), planeMaterial.clone());
      plane.position.set(-10 + i * 25, 10 - i * 10, -30 + i * 10);
      plane.rotation.set(Math.PI * 0.08, Math.PI * 0.05 * i, Math.PI * 0.02);
      plane.userData = {
        type: 'glowPlane',
        rotationSpeed: 0.0008 + i * 0.0004,
        floatSpeed: 0.25 + i * 0.12,
        startY: plane.position.y,
        opacityOffset: i * 0.04
      };
      this.scene.add(plane);
      this.objects.push(plane);
    }
  }

  createAuroraRibbons() {
    for (let i = 0; i < 2; i++) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-60 + i * 30, -10, -40),
        new THREE.Vector3(-15 + i * 10, 20, -5),
        new THREE.Vector3(22 + i * 15, 8, 20),
        new THREE.Vector3(60 - i * 12, -8, 35)
      ]);

      const geometry = new THREE.TubeGeometry(curve, 80, 0.7, 18, false);
      const material = new THREE.MeshStandardMaterial({
        color: 0xfcde6a,
        emissive: 0xfff1a8,
        emissiveIntensity: 0.22,
        transparent: true,
        opacity: 0.4,
        side: THREE.DoubleSide
      });
      const ribbon = new THREE.Mesh(geometry, material);
      ribbon.userData = {
        type: 'auroraRibbon',
        rotationSpeed: 0.001 + i * 0.0005,
        hueShift: i * 0.15
      };
      this.scene.add(ribbon);
      this.objects.push(ribbon);
    }
  }

  createSparkClusters() {
    const geometry = new THREE.BufferGeometry();
    const count = 120;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 180;
      positions[i + 1] = (Math.random() - 0.5) * 120;
      positions[i + 2] = (Math.random() - 0.5) * 120;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xffd67a,
      size: 0.7,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.35
    });

    const sparks = new THREE.Points(geometry, material);
    sparks.userData = { type: 'sparkCluster', floatSpeed: 0.6 };
    this.scene.add(sparks);
    this.objects.push(sparks);
  }

  createParticles(count) {
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 200;
      positions[i + 1] = (Math.random() - 0.5) * 200;
      positions[i + 2] = (Math.random() - 0.5) * 200;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xd4af37,
      size: 0.5,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.6
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    particleSystem.userData = { type: 'particles' };

    this.scene.add(particleSystem);
    this.objects.push(particleSystem);
  }

  createStarfield() {
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1000;
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 500;
      positions[i + 1] = (Math.random() - 0.5) * 500;
      positions[i + 2] = (Math.random() - 0.5) * 500;
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.7,
      sizeAttenuation: true
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    stars.userData = { type: 'starfield' };

    this.scene.add(stars);
    this.objects.push(stars);
  }

  createFloatingCourseCards() {
    const cardGeometry = new THREE.BoxGeometry(15, 10, 0.5);

    for (let i = 0; i < 6; i++) {
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(Math.random(), 0.6, 0.4),
        metalness: 0.5,
        roughness: 0.5,
        emissive: new THREE.Color().setHSL(Math.random(), 0.6, 0.3),
        emissiveIntensity: 0.1
      });

      const card = new THREE.Mesh(cardGeometry, material);
      card.position.set(
        (i % 3 - 1) * 40,
        (Math.floor(i / 3) - 1) * 40,
        (Math.random() - 0.5) * 20
      );
      card.rotation.set(
        (Math.random() - 0.5) * 0.3,
        (Math.random() - 0.5) * 0.3,
        0
      );

      card.userData = {
        type: 'courseCard',
        rotationSpeed: (Math.random() - 0.5) * 0.005,
        floatSpeed: 0.002,
        startY: card.position.y
      };

      this.scene.add(card);
      this.objects.push(card);
    }
  }

  createBackgroundSpheres() {
    for (let i = 0; i < 5; i++) {
      const sphereGeometry = new THREE.SphereGeometry(10 + Math.random() * 10, 32, 32);
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(Math.random() * 0.3 + 0.1, 0.5, 0.3),
        metalness: 0.6,
        roughness: 0.4,
        emissive: new THREE.Color().setHSL(Math.random() * 0.3 + 0.1, 0.5, 0.2),
        emissiveIntensity: 0.1
      });

      const sphere = new THREE.Mesh(sphereGeometry, material);
      sphere.position.set(
        (Math.random() - 0.5) * 150,
        (Math.random() - 0.5) * 150,
        (Math.random() - 0.5) * 100 - 50
      );

      sphere.userData = {
        type: 'bgSphere',
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.001,
          y: (Math.random() - 0.5) * 0.001,
          z: (Math.random() - 0.5) * 0.001
        }
      };

      this.scene.add(sphere);
      this.objects.push(sphere);
    }
  }

  createEducationWorld() {
    const worldGroup = new THREE.Group();
    const worldMaterial = new THREE.MeshStandardMaterial({
      color: 0x1f3a5f,
      metalness: 0.3,
      roughness: 0.4,
      emissive: 0x0d2236,
      emissiveIntensity: 0.08
    });

    const globe = new THREE.Mesh(new THREE.SphereGeometry(14, 32, 32), worldMaterial);
    globe.position.set(0, -5, 0);
    globe.userData = { type: 'worldGlobe', rotationSpeed: 0.002 };
    worldGroup.add(globe);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(22, 0.8, 16, 120), new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.3,
      roughness: 0.5,
      emissive: 0xd4af37,
      emissiveIntensity: 0.06,
      transparent: true,
      opacity: 0.85
    }));
    ring.rotation.x = Math.PI / 2;
    worldGroup.add(ring);

    for (let i = 0; i < 6; i++) {
      const icon = new THREE.Mesh(new THREE.IcosahedronGeometry(3.5, 1), new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.7,
        roughness: 0.2,
        emissive: 0xd4af37,
        emissiveIntensity: 0.18
      }));
      const angle = (i / 6) * Math.PI * 2;
      icon.position.set(Math.cos(angle) * 34, Math.sin(angle) * 12, Math.sin(angle * 1.2) * 12);
      icon.userData = {
        type: 'educationIcon',
        rotationSpeed: { x: 0.002 + i * 0.0004, y: 0.001 + i * 0.0006 },
        floatSpeed: 0.8,
        floatRange: 4,
        startY: icon.position.y
      };
      worldGroup.add(icon);
      this.objects.push(icon);
    }

    worldGroup.position.set(0, -8, -15);
    worldGroup.userData = { type: 'educationWorld', rotationSpeed: 0.0015 };
    this.scene.add(worldGroup);
    this.objects.push(worldGroup);
  }

  createCoursesEnvironment() {
    for (let i = 0; i < 4; i++) {
      const geometry = new THREE.DodecahedronGeometry(5 + Math.random() * 3, 0);
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(0.1 + i * 0.08, 0.7, 0.5),
        metalness: 0.6,
        roughness: 0.3,
        emissive: 0xd4af37,
        emissiveIntensity: 0.12
      });
      const obj = new THREE.Mesh(geometry, material);
      obj.position.set((Math.random() - 0.5) * 100, (Math.random() - 0.5) * 60, (Math.random() - 0.5) * 40);
      obj.userData = {
        type: 'courseFloat',
        rotationSpeed: { x: 0.002 + Math.random() * 0.002, y: 0.002 + Math.random() * 0.002 },
        floatSpeed: 0.9,
        floatRange: 5,
        startY: obj.position.y
      };
      this.scene.add(obj);
      this.objects.push(obj);
    }
  }

  createFloatingContactCards() {
    for (let i = 0; i < 3; i++) {
      const card = new THREE.Mesh(new THREE.BoxGeometry(18, 10, 0.8), new THREE.MeshStandardMaterial({
        color: 0x0f2e4c,
        metalness: 0.25,
        roughness: 0.4,
        emissive: 0x0a1b2f,
        emissiveIntensity: 0.06,
        transparent: true,
        opacity: 0.95
      }));
      card.position.set((i - 1) * 28, 8 - i * 4, -20 + i * 8);
      card.rotation.set(-0.15, 0.15 * (i - 1), 0);
      card.userData = {
        type: 'contactCard',
        rotationSpeed: { y: 0.001 + i * 0.0005 },
        floatSpeed: 0.65,
        floatRange: 6,
        startY: card.position.y
      };
      this.scene.add(card);
      this.objects.push(card);
    }
  }

  createDashboardRings() {
    for (let i = 0; i < 3; i++) {
      const torus = new THREE.Mesh(new THREE.TorusGeometry(14 + i * 8, 1.2, 16, 120), new THREE.MeshStandardMaterial({
        color: i === 1 ? 0xd4af37 : 0x1a3a52,
        metalness: 0.35,
        roughness: 0.45,
        emissive: 0xd4af37,
        emissiveIntensity: 0.1 + i * 0.07,
        transparent: true,
        opacity: 0.75
      }));
      torus.rotation.x = Math.PI / 2;
      torus.position.set(0, -6, -10 - i * 10);
      torus.userData = {
        type: 'dashboardRing',
        rotationSpeed: 0.004 + i * 0.001,
        floatSpeed: 0.5,
        floatRange: 4,
        startY: torus.position.y
      };
      this.scene.add(torus);
      this.objects.push(torus);
    }
  }

    // Subtle moving animations: globe spin, icons float, particle pulse, camera idle orbit
    updateMovingAnimations(elapsed) {
      // Rotate world group(s) and globe
      this.scene.traverse((node) => {
        if (!node.userData) return;

        if (node.userData.type === 'worldGlobe') {
          node.rotation.y += 0.0025;
        }

        if (node.userData.type === 'educationIcon') {
          node.rotation.y += 0.008 + Math.sin(elapsed * 0.6) * 0.001;
          node.position.y = node.userData.startY + Math.sin(elapsed * 0.9 + node.id) * 0.5;
        }

        if (node.userData.type === 'educationWorld') {
          node.rotation.y += 0.0012;
        }

        if (node.userData.type === 'starfield') {
          node.rotation.y += 0.0001;
          if (node.material) {
            node.material.size = 0.55 + Math.sin(elapsed * 1.4) * 0.08;
          }
        }

        if (node.userData.type === 'sparkCluster') {
          node.rotation.y += 0.0008;
          if (node.material) {
            node.material.opacity = 0.25 + Math.sin(elapsed * 2.5) * 0.08;
          }
        }

        if (node.userData.type === 'particles') {
          if (node.material && node.material.size !== undefined) {
            node.material.size = 0.45 + Math.sin(elapsed * 2.0) * 0.12;
          }
        }
      });

      // Camera idle orbit when mouse is near center
      const idleThreshold = 0.02;
      if (Math.abs(this.mouseTarget.x) < idleThreshold && Math.abs(this.mouseTarget.y) < idleThreshold) {
        const orbitAngle = elapsed * 0.04;
        const radius = 8;
        const targetX = Math.cos(orbitAngle) * radius;
        const targetZ = Math.sin(orbitAngle) * radius + 32 - this.scrollOffset * 8;
        this.camera.position.x += (targetX - this.camera.position.x) * 0.02;
        this.camera.position.z += (targetZ - this.camera.position.z) * 0.02;
      }
    }

  createTimelineObjects() {
    for (let i = 0; i < 5; i++) {
      const geometry = new THREE.OctahedronGeometry(5, 2);
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(0.15, 0.7, 0.5),
        metalness: 0.7,
        roughness: 0.3,
        emissive: 0xd4af37,
        emissiveIntensity: 0.15
      });

      const obj = new THREE.Mesh(geometry, material);
      obj.position.set(-60 + i * 30, 0, (Math.random() - 0.5) * 30);

      obj.userData = {
        type: 'timeline',
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.01,
          y: (Math.random() - 0.5) * 0.01,
          z: (Math.random() - 0.5) * 0.01
        }
      };

      this.scene.add(obj);
      this.objects.push(obj);
    }
  }

  createAchievementObjects() {
    for (let i = 0; i < 5; i++) {
      const geometry = new THREE.IcosahedronGeometry(6, 4);
      const material = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.8,
        roughness: 0.2,
        emissive: 0xd4af37,
        emissiveIntensity: 0.25
      });

      const achievement = new THREE.Mesh(geometry, material);
      achievement.position.set(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 50
      );

      achievement.userData = {
        type: 'achievement',
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.015,
          y: (Math.random() - 0.5) * 0.015
        },
        floatSpeed: 0.003,
        startY: achievement.position.y
      };

      this.scene.add(achievement);
      this.objects.push(achievement);
    }
  }

  createPricingObjects() {
    const cardGeometry = new THREE.BoxGeometry(12, 16, 1);

    for (let i = 0; i < 3; i++) {
      const material = new THREE.MeshStandardMaterial({
        color: i === 1 ? 0xd4af37 : 0x1a3a52,
        metalness: 0.6,
        roughness: 0.4,
        emissive: i === 1 ? 0xd4af37 : 0x0a1929,
        emissiveIntensity: i === 1 ? 0.3 : 0.1
      });

      const card = new THREE.Mesh(cardGeometry, material);
      card.position.set((i - 1) * 35, 0, (Math.random() - 0.5) * 20);

      if (i === 1) {
        card.scale.set(1.1, 1.1, 1);
      }

      card.userData = {
        type: 'pricingCard',
        rotationSpeed: (Math.random() - 0.5) * 0.005,
        floatSpeed: 0.002,
        startY: card.position.y
      };

      this.scene.add(card);
      this.objects.push(card);
    }
  }

  createContactEnvironment() {
    // Create geometric shapes for contact environment
    for (let i = 0; i < 8; i++) {
      const geometries = [
        new THREE.TetrahedronGeometry(8),
        new THREE.OctahedronGeometry(8),
        new THREE.DodecahedronGeometry(8)
      ];

      const geometry = geometries[i % geometries.length];
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(Math.random(), 0.6, 0.4),
        metalness: 0.7,
        roughness: 0.3,
        emissive: new THREE.Color().setHSL(Math.random(), 0.6, 0.3),
        emissiveIntensity: 0.15
      });

      const obj = new THREE.Mesh(geometry, material);
      obj.position.set(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 50
      );

      obj.userData = {
        type: 'contactObj',
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.01,
          y: (Math.random() - 0.5) * 0.01,
          z: (Math.random() - 0.5) * 0.01
        }
      };

      this.scene.add(obj);
      this.objects.push(obj);
    }
  }

  createAmbientObjects() {
    for (let i = 0; i < 6; i++) {
      const geometry = new THREE.SphereGeometry(8, 32, 32);
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(0.15, 0.7, 0.3),
        metalness: 0.5,
        roughness: 0.5,
        emissive: 0xd4af37,
        emissiveIntensity: 0.1
      });

      const sphere = new THREE.Mesh(geometry, material);
      sphere.position.set(
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 50
      );

      sphere.userData = {
        type: 'ambient',
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.008,
          y: (Math.random() - 0.5) * 0.008
        },
        floatSpeed: 0.002,
        startY: sphere.position.y
      };

      this.scene.add(sphere);
      this.objects.push(sphere);
    }
  }

  createAnalyticsObjects() {
    // Create bar chart-like objects
    const barGeometry = new THREE.BoxGeometry(8, 1, 8);

    for (let i = 0; i < 8; i++) {
      const height = 2 + Math.random() * 8;
      const geometry = new THREE.BoxGeometry(8, height, 8);
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(Math.random() * 0.15, 0.8, 0.5),
        metalness: 0.6,
        roughness: 0.4,
        emissive: 0xd4af37,
        emissiveIntensity: 0.2
      });

      const bar = new THREE.Mesh(geometry, material);
      bar.position.set(
        (i - 3.5) * 18,
        height / 2 - 10,
        (Math.random() - 0.5) * 20
      );

      bar.userData = {
        type: 'analytics',
        baseHeight: height,
        oscillation: 0
      };

      this.scene.add(bar);
      this.objects.push(bar);
    }

    // Add floating spheres
    for (let i = 0; i < 5; i++) {
      const sphereGeometry = new THREE.SphereGeometry(5, 32, 32);
      const material = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.7,
        roughness: 0.3,
        emissive: 0xd4af37,
        emissiveIntensity: 0.25
      });

      const sphere = new THREE.Mesh(sphereGeometry, material);
      sphere.position.set(
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 80,
        (Math.random() - 0.5) * 40
      );

      sphere.userData = {
        type: 'analyticsSphere',
        rotationSpeed: {
          x: (Math.random() - 0.5) * 0.01,
          y: (Math.random() - 0.5) * 0.01
        },
        floatSpeed: 0.003,
        startY: sphere.position.y
      };

      this.scene.add(sphere);
      this.objects.push(sphere);
    }
  }

  onPointerMove(event) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.mouseTarget.x = (event.clientX / width) * 2 - 1;
    this.mouseTarget.y = -(event.clientY / height) * 2 + 1;
  }

  onScroll(normalizedScroll) {
    this.scrollOffset = Math.min(Math.max(normalizedScroll, 0), 1);
  }

  // ============================================
  // ANIMATION & RENDERING
  // ============================================

  animate() {
    if (!this.isInitialized) return;

    this.animationId = requestAnimationFrame(() => this.animate());
    const elapsed = this.clock.getElapsedTime();

    this.mouse.lerp(this.mouseTarget, 0.07);
    const xOffset = this.mouse.x * 14;
    const yOffset = this.mouse.y * 10;
    const targetZ = THREE.MathUtils.lerp(this.camera.position.z, 42 - this.scrollOffset * 12, 0.08);

    this.camera.position.x += (xOffset - this.camera.position.x) * 0.08;
    this.camera.position.y += (yOffset - this.camera.position.y) * 0.08;
    this.camera.position.z = targetZ;
    this.camera.lookAt(0, 0, 0);

    this.lightSources.forEach((light, index) => {
      const speed = 0.7 + index * 0.18;
      light.position.x = Math.sin(elapsed * speed) * 25;
      light.position.y = Math.cos(elapsed * speed * 0.85) * 18 + 18;
      if (light.isPointLight) {
        light.intensity = 0.3 + Math.sin(elapsed * 0.85 + index) * 0.08;
      }
    });

    this.objects.forEach((obj) => {
      const userData = obj.userData;
      if (!userData) return;

      if (userData.rotationSpeed) {
        if (typeof userData.rotationSpeed === 'object') {
          obj.rotation.x += userData.rotationSpeed.x;
          obj.rotation.y += userData.rotationSpeed.y;
          obj.rotation.z += userData.rotationSpeed.z || 0;
        } else {
          obj.rotation.z += userData.rotationSpeed;
        }
      }

      if (userData.floatSpeed && userData.startY !== undefined) {
        obj.position.y = userData.startY + Math.sin(elapsed * userData.floatSpeed) * userData.floatRange;
      }

      if (userData.type === 'analytics') {
        userData.oscillation += 0.02;
        const newHeight = userData.baseHeight * (1 + Math.sin(userData.oscillation) * 0.12);
        obj.scale.y = Math.max(newHeight / userData.baseHeight, 0.2);
        obj.position.y = newHeight / 2 - 10;
      }

      if (userData.type === 'pricingCard') {
        obj.material.emissiveIntensity = 0.2 + Math.sin(elapsed * 1.7 + obj.position.x) * 0.15;
      }

      if (userData.type === 'orb') {
        obj.rotation.x += userData.rotationSpeed.x;
        obj.rotation.y += userData.rotationSpeed.y;
        obj.position.y = userData.startY + Math.sin(elapsed * userData.floatSpeed) * userData.floatRange;
      }

      if (userData.type === 'diploma') {
        obj.rotation.x += userData.rotationSpeed.x;
        obj.rotation.y += userData.rotationSpeed.y;
        obj.rotation.z += userData.rotationSpeed.z;
        obj.position.y = userData.startY + Math.sin(elapsed * userData.floatSpeed) * userData.floatRange;
      }

      if (userData.type === 'ribbon' && obj.material) {
        obj.rotation.y += userData.rotationSpeed;
        obj.material.opacity = 0.45 + Math.sin(elapsed * 1.3 + obj.position.x) * 0.1;
      }

      if (userData.type === 'premiumRing') {
        obj.rotation.z += userData.rotationSpeed;
      }

      if (userData.type === 'lightStream') {
        obj.position.y = userData.startY + Math.sin(elapsed * userData.floatSpeed) * 8;
        if (obj.material) {
          obj.material.emissiveIntensity = 0.3 + Math.sin(elapsed * 1.1 + userData.hueShift) * 0.12;
          obj.material.opacity = 0.12 + Math.sin(elapsed * 1.2 + userData.hueShift) * 0.04;
        }
      }

      if (userData.type === 'comet') {
        obj.position.x += userData.speed;
        obj.position.y = userData.offsetY + Math.sin(elapsed * userData.drift) * 5;
        if (obj.position.x > 120) {
          obj.position.x = userData.startX - 180;
        }
        if (obj.material) {
          obj.material.emissiveIntensity = 0.8 + Math.sin(elapsed * 2.4 + obj.position.x * 0.05) * 0.18;
        }
      }
    });

    // Apply additional moving animations
    this.updateMovingAnimations(elapsed);

    this.renderer.render(this.scene, this.camera);
  }

  onWindowResize() {
    if (!this.isInitialized || !this.renderer) return;

    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  }

  clearScene() {
    this.objects.forEach((obj) => {
      this.scene.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
    this.objects = [];
    this.particles = [];
  }

  dispose() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }

    this.clearScene();

    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.forceContextLoss();
      this.container.removeChild(this.renderer.domElement);
    }

    window.removeEventListener('pointermove', this.onPointerMoveHandler);
    window.removeEventListener('scroll', this.onScrollHandler);

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.isInitialized = false;
  }
}

// Export for use in other modules
window.ThreeSceneManager = ThreeSceneManager;
