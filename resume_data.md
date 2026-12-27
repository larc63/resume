---
# PERSONAL & CONTACT INFORMATION
# Edit these fields with your personal details
name: "Luis A. Rodriguez-Condit"
role: "Technical Architect – Embedded & Web Systems"
location: "Wylie, TX"

contact:
  phone: "+1-972-850-6310"
  email: "larc63@gmail.com"
  linkedin: "larc63"
  github: "larc63"

# PROFESSIONAL SUMMARY
# Customize this for tailored resumes to highlight relevant experience for specific roles
# TODO: My sweet spot is owning solutions from end to end
# TODO: using ai in practical ways that make sense and provide a positive business impact

summary: "I'm a Senior Software Engineer with over 20 years of experience building software that ranges from video games for small resource limited mobile devices to web applications used by millions of users. I prioritize user experiences to help them achieve whatever their trying to do in a simpler, quicker fashion. I am capable of being an individual contributor, or leading teams where I use my organizational and emotional skills to deliver what the customer or business needs. In a mentor or lead role, I tend to be empathetic, looking for ways to keep the team's morale up so we can all be more efficient. Overall I love to design, write and deliver software that is not only technically sound, but also meaningful and user-centered."

# SKILLS SECTION
# Organize by category. Each skill has:
#   - name: the technology/skill name
#   - proficiency: 1-100 (80+ expert, 50-79 proficient, <50 expanding)
#   - years: years of experience (optional)
skills:
  - category: "Languages"
    items:
      - name: "C"
        proficiency: 80
      - name: "JavaScript"
        proficiency: 90
      - name: "TypeScript"
        proficiency: 70
      - name: "Python"
        proficiency: 50
      - name: "CSS"
        proficiency: 70
      - name: "HTML"
        proficiency: 80
      - name: "Java"
        proficiency: 50
      - name: "C++"
        proficiency: 50
      - name: "Objective-C"
        proficiency: 50
      - name: "Swift"
        proficiency: 50
      - name: "z80 Assembly"
        proficiency: 40
      - name: "Brew"
        proficiency: 50
      - name: "J2ME"
        proficiency: 50

  - category: "System and Low Level"
    items:
      - name: "Emscripten"
        proficiency: 70
      - name: "Markdown"
        proficiency: 80
      - name: "MermaidJS"
        proficiency: 50
      - name: "Visio"
        proficiency: 50
      - name: "Hardware Emulation"
        proficiency: 80
      - name: "WebAssembly"
        proficiency: 60
      - name: "OpenAPI/Swagger"
        proficiency: 60
      - name: "Java Native Interface"
        proficiency: 50
      - name: "WebSerial"
        proficiency: 50
      - name: "WebUSB"
        proficiency: 50
      - name: "USB Communication"
        proficiency: 50
      - name: "Cross-Compilation"
        proficiency: 50

  - category: "Mobile/Web/Frameworks"
    items:
      - name: "Angular"
        proficiency: 60
      - name: "Spring Boot"
        proficiency: 50
      - name: "Lua"
        proficiency: 50
      - name: "Gulp"
        proficiency: 50
      - name: "Ant"
        proficiency: 50
      - name: "Mocha"
        proficiency: 50
      - name: "Jasmine"
        proficiency: 50
      - name: "Selenium WebDriver"
        proficiency: 50
      - name: "Jest"
        proficiency: 50
      - name: "React Testing Library"
        proficiency: 50

  - category: "Leadership & Practices"
    items:
      - name: "Test-Driven Development"
        proficiency: 75
      - name: "Technical Leadership"
        proficiency: 50
      - name: "Agile/Scrum"
        proficiency: 80
      - name: "Project Coordination"
        proficiency: 50
      - name: "Git"
        proficiency: 75

---

# PROFESSIONAL EXPERIENCE

## Lennox International

**Position:** Lead Software Engineer  
**Location:** Dallas, TX  
**Dates:** Mar 2026 - present  
**Company URL:** http://lennox.com  
**Summary:** Design and implement test automation framework

**Overview:**
Transitioned from field systems engineering into a software validation role, leveraging 20+ years of experience to establish robust testing infrastructure for hardware-in-the-loop environments.

### Software Validation Engineer
**Duration:** 2026  
**Product/Team:** Core Controller  
**Technologies:** Python, AI Copilot

Implemented libraries and scripts for hardware-in-the-loop automated testing.

---

## Texas Instruments

**Position:** Software Architect  
**Location:** Dallas, TX  
**Dates:** Nov 2010 - Sep 2025  
**Company URL:** http://education.ti.com  
**Summary:** Design and implement functional models of the client's new products and features.

**Overview:**
Tenure involved an evolution from rapid functional prototyping (building POCs and starter code, thus, reducing time-to-market) and deep systems engineering to technical leadership roles and architectural oversight. Considered the go-to person for bringing low-level hardware emulation and proprietary communication protocols to desktop and web applications. As part of the metrics task force, designed and met code quality metrics with tools like unit tests, code sanitizers, linters and static analyzers. This career progression was formally recognized with an appointment to the first rung of TI's Technical Ladder.

### Calculator Web Apps
**Duration:** 2025  
**Product/Team:** N/A  
**Technologies:** Javascript, Typescript, Angular, Material UI, SSO, Selenium, WebSerial, Tomcat, InVision, Sketch

Led team that implemented the functionality for 2 web apps: One for USB connectivity with the calculator and another shell for the emulator of the calculator. Serving functions of development lead, scrum master. Reviewed user requirements and wrote technical requirements. Web apps were written in Angular, with libraries compiled from C via Emscripten. For USB connectivity, used WebSerial API.

### Calculator Web App Localization
**Duration:** 2025  
**Product/Team:** N/A  
**Technologies:** Javascript, Typescript, Angular, Material UI, SSO, Selenium, WebSerial, Tomcat, InVision, Sketch

Implemented multi-language support using Angular's i18n tools and custom scripts to convert content into formats compatible with the translation workflow.

### Calculator File Transfer Library
**Duration:** 2024-2025  
**Product/Team:** N/A  
**Technologies:** Javascript, Typescript, Angular, Material UI, Selenium, InVision, Sketch

Designed and implemented functionality for performing file transfers between 1) Web app and physical calculator using WebSerial API and 2) A webapp that contains an emulated calculator, making the API between both libraries match so they can be a drop-in replacement for each other

### Calculator Transformation Graphing
**Duration:** 2024-2025  
**Product/Team:** N/A  
**Technologies:** C, CUnit, InVision, Sketch

Implemented functionality to support animating graphs on new hardware platform written in C, using the APIs provided by the calculator's tools.

### Calculator Build Environment
**Duration:** 2020-2025  
**Product/Team:** N/A  
**Technologies:** Javascript, Gulp, CMake, MSBuild, Visual Studio, Python, Node.js, WebAssembly, Mocha, Jenkins

Developed and maintained gulp.js scripts that automated the complex process of invoking disparate platform build tools, such as CMake and MSBuild. This build system was later optimized for speed by restructuring the workflow into parallel Jenkins jobs, resulting in a 70% build time speed-up. The task division was actively managed and rebalanced to sustain peak performance.

### Communications Library
**Duration:** 2024-2025  
**Product/Team:** N/A  
**Technologies:** C, Javascript, Emscripten, WebSerial, Kermit, CBOR, pthread, eslint, Mocha, Chai, Istanbul, Google Closure Compiler, Terse, Confluence Wiki

Implemented JavaScript+WebAssembly library that provided a promisified API to communicate web apps with USB-connected calculators and emulated devices via a proprietary communications protocol that uses Kermit and CBOR-encodings

### Calculator Device Emulation
**Duration:** 2020-2025  
**Product/Team:** N/A  
**Technologies:** Javascript, C, Emscripten, WebAssembly, SVG, pthread, cUnit, Mocha, Chai, Istanbul, eslint, Google Closure Compiler, Terse, JSObfuscator, Confluence Wiki

Designed and implemented the glue layer and plain JavaScript shell to enable the calculator's embedded application code to work on the web by transpiling to WebAssembly. Coordinated cross-functional team that did development and test for new features. Designed and implemented an automation entry point using WebSockets.

### Test Automation Framework Integration
**Duration:** 2020, 2025  
**Product/Team:** N/A  
**Technologies:** Javascript, C, Emscripten, WebAssembly, pthread, WebSockets, Node.js, Python, Mocha, Chai

In lieu of an ability on the browser to directly wait for events from another process, designed and implemented an automation entry point using WebSockets for an intermediate server, and both test-driving processes in Python as well as the system under test in JavaScript.

### Angular Web App for TI-84 Plus CE
**Duration:** 2022  
**Product/Team:** TI-84 Plus CE Online Calculator  
**Technologies:** Angular, Typescript, Material UI, Selenium, InVision, SSO, LocalStorage, Google Analytics  
**URL:** https://84plusce.ti.com/8eu

Implemented Angular application that provides access to an emulator for the TI 84 Plus CE calculator on web browsers. Implemented single-sign-on usage for user authentication (OAuth identity) and license validation (entitlement) via 3rd party provider. This was the first publicly available TI calculator on a web app with over 1500 users in first month.

### Angular Web App for TI-Nspire CX II
**Duration:** 2022-2023  
**Product/Team:** TI Nspire CX II Online Calculator  
**Technologies:** Javascript, C, Emscripten, Mocha, Clipboard API

Consulted with team implementing the glue layer as well as the application in Angular. Implemented prototype for in-emulator clipboard interaction with system clipboard using the Clipboard API.

### Angular Web App and Middleware for License Activation
**Duration:** 2020-2021  
**Product/Team:** License Activation Center  
**Technologies:** Angular, Typescript, Material UI, Selenium, Java, JUnit, Spring Boot, SQL, REST API, OAuth  
**URL:** https://activation.ti.com/activate/

Designed and implemented a key validation interface in coordination with our DBA to provide users a means to activate license codes. Front end implementation written in Angular with a RESTful middleware implemented in Java+SpringBoot communicating with an Oracle database. Implemented multi-language support using Angular's i18n tools and custom scripts to convert content into formats compatible with the translation workflow.

### TI-84 Plus CE Chrome App
**Duration:** 2020  
**Product/Team:** TI-84 Plus CE Chrome App  
**Technologies:** Angular, Typescript, Material UI, Selenium, ChromeApp API, LocalStorage, Chrome App Store, Google Analytics

In reaction to the covid pandemic, led the team that worked to support remote learning on Chrome OS allowing students coming back from spring break to have a TI calculator to work with.

### TI Connect For Chrome OS
**Duration:** 2015-2016  
**Product/Team:** TI Connect for Chrome OS  
**Technologies:** Chrome USB API, AngularJS, JavaScript, CARS, Chrome App API  
**URL:** https://education.ti.com/en/products/computer-software/ti-connect-ce-chrome-os

Ported the communications layer on a utility that talks to TI calculators using Chrome's USB API. Implemented user-facing features in AngularJS in combination with Chrome APIs.

### TI Connect CE
**Duration:** 2013-2015  
**Product/Team:** TI Connect CE  
**Technologies:** CARS Protocol, Java, JNI, C, Windows, macOS, USB Communication  
**URL:** https://education.ti.com/en/products/computer-software/ti-connect-ce-sw

Delivered cross-platform compatibility for a proprietary CARS communication protocol by porting the codebase to generate platform-native libraries (Windows/macOS). Established the USB communication architecture using an abstraction layer and integrated the functionality into the application via Java Native Interface (JNI).

### TI SmartView (Hardware Emulation)
**Duration:** 2013-2016  
**Product/Team:** TI SmartView  
**Technologies:** Hardware Emulation, Java, JavaScript  
**URL:** https://education.ti.com/en/us/products/computer_software/ti-smartview-software/ti-smartview-ce-emulator-software-for-the-ti-84-plus-family/tabs/overview

Wrote and reviewed user requirements. Designed and implemented features related to interacting with emulated hardware. Helped the development team solve memory and performance issues.

### TI 84 Plus CE ExamCalc
**Duration:** 2013  
**Product/Team:** TI-84 Plus CE ExamCalc  
**Technologies:** eZ80 Emulation, JavaScript, HTML, CSS  
**URL:** https://education.ti.com/en/product-resources/examcalc-software

Implemented emulators for eZ80-based devices which have gone through our client's pilots involving 800k users without any reported issues.

### ExamCalcs TI-84 Plus SE, TI-84 Plus C
**Duration:** 2012-2013  
**Product/Team:** ExamCalcs  
**Technologies:** JavaScript, z80 Assembly  
**URL:** https://education.ti.com/en/product-resources/examcalc-software

TI calculators that are approved for use on ACT, SAT, and AP exams, as well as most state assessments. Ported and implemented calculator emulators to the web. Adapted Z80 opcodes and emulated the TI-84 Silver Edition and TI-84 Plus C's ASICs. Ported Toshiba T4 CPU emulation from Java and implemented the TI-108 and TI-30MV's ASICs. Pilots involving 800k users without any reported issues.

### Document Display Standardization
**Duration:** 2012  
**Product/Team:** TI-Nspire  
**Technologies:** Java, C

Given the strong desire for documents to display with the same word-wrapping and character counts on all supported devices (iPad being a new addition): researched and developed guidelines and layout rules for document rendering when being displayed on different screen resolutions.

### Lua Glue
**Duration:** 2011  
**Product/Team:** TI-Nspire  
**Technologies:** Lua, C, Java  
**URL:** https://education.ti.com/en/resources/lua-scripting

Designed and implemented the infrastructure allowing new classroom activities to use the Lua scripting language. The C counterpart for the Lua bindings, as well as the Lua engine itself gets cross-compiled to run on different platforms including iOS, Nucleus and desktop operating systems.

### Image Question type
**Duration:** 2011  
**Product/Team:** TI-Nspire  
**Technologies:** Lua, C, Java  
**URL:** https://education.ti.com/html/webhelp/EG_TINspire/EN/content/m_teacherq/tq_adding_questions.HTML

Designed and implemented some of the infrastructure necessary to create new classroom activities using the Lua scripting language. The C counterpart for the Lua bindings, as well as the Lua engine itself gets cross-compiled to run on different platforms including iOS, Nucleus and desktop operating systems. The use of Lua would open up the possibility of expanding TI-Nspire's question types in the future without needing to write them in Java or C

### UI And Background Thread Refactor
**Duration:** 2011  
**Product/Team:** TI-Nspire  
**Technologies:** Java, JNI, C, Multithreading

Worked in conjunction with the development team to refactor the usage of JNI by piping requests to the backing C libraries into a single thread, minimizing UI lockups and improving performance and memory usage overall.

### Open Source Auditing
**Duration:** 2018-2025  
**Product/Team:** TI Connect CE, TI-Smartview CE, TI Smartview Mathprint Edition  
**Technologies:** Jira, Confluence Wiki

Responsible for reviewing third party library lists to determine their eligibility for integrating into our products. End result of this per-release activity is a list of attributions that would get appended to the EULA for each shipped product.

### Tech Sync Coordinator
**Duration:** 2018-2025  
**Product/Team:** N/A  
**Technologies:** Webex, Outlook

Coordinated business-wide information sharing sessions and recruited presenters for the same. This weekly series resulted in broader understanding of deep technical topics as well as business-related subjects.

---

## Digital Chocolate

**Position:** Game Engineering Manager  
**Location:** Mexicali, B. C.  
**Dates:** 2009-2010  
**Company URL:** https://www.ign.com/games/producer/lemonquest  
**Summary:** Managed the team doing porting for the US carriers' devices.

### Tool Programmer
**Duration:** 2008  
**Product/Team:** Racing game stage editor  
**Technologies:** Java

Aided in the development of a stage editor for a racing game, done in Java.

### Circulate and Circulate Prologue
**Duration:** 2008  
**Product/Team:** Circulate / Circulate Prologue  
**Technologies:** DirectX, OpenGL ES, OpenAL, iPhone SDK  
**URL:** https://www.pocketgamer.com/circulate/review/

Originally a PC based game; it was ported to the iPhone platform. Game used every user-friendly feature on the iPhone, including its 3D sound capabilities with OpenAL and its accelerometer. Ported the DirectX implementation to the iPhone's OpenGL ES, converting 3D models from quads to triangles. Translated levels originally designed for desktop/mouse to be usable on a touch device. This game earned a bronze medal from pocketgamer.co.uk.

### iFit
**Duration:** 2009  
**Product/Team:** iFit  
**Technologies:** OpenGL ES, iPhone SDK

Wrote an application that provided pedometer functionality as well as fitness tips for the iPhone

---

## Gameloft

**Position:** Lead Game Programmer  
**Location:** Mexicali, Baja California, Mexico  
**Dates:** August 2005 to March 2008  
**Company URL:** http://www.gameloft.com  
**Summary:** Various roles, starting from Porting Engineer, Lead Developer, 3d Programmer and R&D Programmer

### Blockbreaker for iPhone
**Duration:** 2007-2008  
**Product/Team:** Blockbreaker for iPhone  
**Technologies:** C, OpenGL ES, Objective-C, iPhone

Developed and ported first prototype for the brick-breaker game using the Celestial framework for iPhone. The Mexico studio's team was the first to build a successful prototype which led to the studio being assigned more iPhone projects. Used C-implementation for OpenGL ES as graphics engine and sourced models from other platforms.

### Bikini Volleyball Mini Games
**Duration:** 2007  
**Product/Team:** Bikini Volleyball  
**Technologies:** Java, Mobile Game Development

Implemented mini-games that were included with the main volleyball game when built for devices that would support them

### 3d Programmer
**Duration:** 2006-2007  
**Product/Team:** Multiple 3D mobile game ports  
**Technologies:** Java, JSR184, J2ME, OpenGL ES

In charge of porting multiple game titles for resource-limited, but 3d-capable devices. All ports used Java's JSR184 3d implementation for mobile devices and were adapted by tweaking frustum setup and removing bottlenecks in graphics pipelines where possible, resulting in improved performance or, in some more extreme cases reducing models' polygon count to achieve acceptable frames-per-second and keep games playable

### Virgin Mobile Team Lead
**Duration:** 2005-2006  
**Product/Team:** Virgin Mobile game catalog  
**Technologies:** Java, J2ME, Team Leadership, Mobile Optimization

Led team charged with porting games to Virgin Mobile's catalog of space-constrained devices, often needing to reduce games' scope and swap out graphics with lower-detailed versions in addition to performing micro-optimizations to improve performance

---

# PERSONAL PROJECTS

## 50 Chinese Words
**Location:** Mexicali, Baja California, Mexico  
**Date:** 2009  
**URL:** https://itunes.apple.com/us/app/50-chinese-words-learn-to/id312982180?mt=8

Wrote an application that reproduces the strokes necessary for writing chinese characters as well as playing their sound. Developed a Chinese character writing tutor for the iPhone.

## Big 2 Poker
**Location:** Mexicali, Baja California, Mexico  
**Date:** 2010  
**URL:** https://itunes.apple.com/us/app/big-2-classic-free/id323375748?mt=8

Wrote graphics engine using C and OpenGL ES. Created art for a Big 2 Poker card game for iPhone OS.

## iAarti for Katha Films
**Location:** Mexicali, Baja California, Mexico  
**Date:** 2010

Wrote a religious-focused application that shows images, plays sounds and uses the iPhone's accelerometer to interact with the user.

---

# EDUCATION

## Graduate Studies
**Institution:** Centro de Investigación Científica y de Educación Superior de Ensenada (CICESE)  
**Location:** Ensenada, Baja California, Mexico  
**Degree:** Completed coursework towards: Master's  
**Major:** Electronics and Telecommunications with specialization in control systems and automation  
**Dates:** 2002-2005  
**URL:** http://www.cicese.edu.mx/

### Robot Control Over Ethernet
**Date:** 2004
As part of the master's degree dissertation researched available RTOS options and developed RT-Linux kernel module to communicate a PC that performed the PD control algorithm and a driver PC that sent control signals and motor positions over TCP sockets with low-latency, minimal-jitter to control a 2-degree-of-freedom robot arm. Control PC had a Java Swing UI connected to the kernel module via Java Native Interface. The driver PC performed I/O operations directly to a data acquisition card from kernel space.

## Undergraduate Degree
**Institution:** Instituto Tecnológico y de Estudios Superiores de Monterrey (ITESM)  
**Location:** Monterrey, Nuevo Leon, Mexico  
**Degree:** Bachelor's  
**Major:** Electronics Systems Engineering  
**Dates:** 1997-2001  
**URL:** http://www.itesm.mx/

### Control And Automation Seminar
**Date:** 2021

Attended summer student exchange at the Unversité de Poitiers, France with a focus on control systems engineering.

### Robot Watchdog
**Date:** 2018

As part of a 2 month internship at CICESE, participated in the design discussions for a watchdog system to avoid wire tangling. Designed the CAD 3D model for the custom enclosure to fit side-by-side on the rack that housed the robot's motor drivers. Performed soldering and validation of the watchdog's PCB.

---

# ONLINE COURSES & CERTIFICATIONS

## 2026
- **Spec-Driven Development with Coding Agents** — DeepLearning.AI — https://www.deeplearning.ai/courses/spec-driven-development-with-coding-agents
- **Learn SQL** — Codecademy — https://www.codecademy.com/learn/learn-sql
- **Claude Code In Action** — Skilljar+Anthropic — https://anthropic.skilljar.com/claude-code-in-action/

## 2025
- **Learn Redux** — Codecademy — https://www.codecademy.com/learn/learn-redux
- **AWS Cloud Practitioner Essentials** — AWS skill Builder — https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7
- **Next.js Fundamentals** — Codecademy — https://www.codecademy.com/learn/intro-to-next-js
- **OpenAPI Fundamentals (LFEL1011)** — Linux Foundation — https://trainingportal.linuxfoundation.org/courses/openapi-fundamentals-lfel1011
- **Learn React Testing** — Codecademy — https://www.codecademy.com/learn/learn-react-testing
- **Learn React: Lifecycle Methods** — Codecademy — https://www.codecademy.com/learn/learn-react-lifecycle-methods
- **Learn React** — Codecademy — https://www.codecademy.com/enrolled/courses/react-101
- **Bluetooth Low Energy Fundamentals** — Nordic Developer Academy — https://academy.nordicsemi.com/courses/bluetooth-low-energy-fundamentals/
- **A Beginner's Guide to Linux Kernel Development (LFD103)** — Linux Foundation — https://training.linuxfoundation.org/training/a-beginners-guide-to-linux-kernel-development-lfd103/
- **Learn C++** — Codecademy — https://www.codecademy.com

## 2015
- **iOS developer nanodegree** — Udacity

## 2014-2015
- **Front-end web developer nanodegree** — Udacity — https://www.udacity.com/course/front-end-web-developer-nanodegree--nd0011

## 2014
- **Website Performance Optimization** — Udacity — https://www.udacity.com/course/ud884 — Certificate: res//UD884.pdf
- **Object-Oriented JavaScript** — Udacity — https://www.udacity.com/course/ud015 — Certificate: res//UD015.pdf
- **Javascript Basics** — Udacity — https://www.udacity.com/course/ud804 — Certificate: res//UD804.pdf
- **Intro to HTML and CSS** — Udacity — https://www.udacity.com/course/ud304 — Certificate: res/UD304.pdf
- **HTML5 Game Development** — Udacity — https://www.udacity.com/course/cs255 — Certificate: res/CS255.pdf

## 2013
- **jQuery** — Codecademy — http://www.codecademy.com/tracks/jquery

## 2012
- **Software Testing** — Udacity — https://www.udacity.com/course/cs258 — Certificate: res/CS258.pdf
- **Web Application Engineering** — Udacity — https://www.udacity.com/course/cs253 — Certificate: res/CS253.pdf
- **Artificial Intelligence for Robotics** — Udacity — https://www.udacity.com/course/cs373 — Certificate: res/CS373.pdf

## 2011
- **Introduction to Artificial Intelligence** — Stanford — http://www.ai-class.com — Certificate: res/AI_letter_signed.pdf

---

# USAGE NOTES FOR AI & HUMANS

## For Humans Editing This File

1. **Maintain YAML format** in the frontmatter (between the `---` delimiters)
2. **Preserve markdown structure:**
   - Companies use `##` (level 2 heading)
   - Roles/projects use `###` (level 3 heading)
   - Subsections use `####` (level 4 heading) if needed
3. **Reorder sections** to tailor: Move most relevant experience to the top for specific job applications
4. **Add/modify descriptions:** Use action verbs and quantify results where possible
5. **Edit skills section:** Update proficiency scores or add/remove skills as experience evolves
6. **Keep dates consistent:** Use format `Month Year - Month Year` or `Month Year - present`

## For AI Processing This File

1. **Parse YAML frontmatter** (header between `---` delimiters) for structured metadata
2. **Generate tailored resumes** by:
   - Filtering companies/roles based on required keywords
   - Reordering sections to match job description priority
   - Selecting relevant skills from each category
3. **Convert to formats:** Use markdown processor to convert to HTML/PDF
4. **Preserve original:** Keep this file as source of truth; generated resumes are derivatives
5. **Diff-friendly:** All content is text-based and version-control friendly

## TODOs for Maintaining This Source

- Review and update summary annually
- Remove outdated courses from Online Courses section
- Add new roles/projects within 2 weeks of completion
- Verify all URLs remain active before distributing tailored resumes
