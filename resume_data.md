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
# Keep the general summary here; tailor a copy for a specific role.
# TODO: My sweet spot is owning solutions from end to end
# TODO: using ai in practical ways that make sense and provide a positive business impact

summary: "I'm a Senior Software Engineer with over 20 years of experience building software that ranges from video games for small resource limited mobile devices to web applications used by millions of users. I prioritize user experiences to help them achieve whatever their trying to do in a simpler, quicker fashion. I am capable of being an individual contributor, or leading teams where I use my organizational and emotional skills to deliver what the customer or business needs. In a mentor or lead role, I tend to be empathetic, looking for ways to keep the team's morale up so we can all be more efficient. Overall I love to design, write and deliver software that is not only technically sound, but also meaningful and user-centered."

# SKILLS SECTION
# Organize by category. Each skill has:
#   - name: the technology/skill name
#   - proficiency: the original 1-100 self-rating, not years of experience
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

<!-- Migration review is still in progress. Confirmed corrections have been made,
but other omissions or inaccuracies may remain. Historical js/resumeData.js,
output/MasterCV.md, and Git history are leads, not automatic replacements for
later edits or the user's confirmed recollections. Preserve uncertainty when
using this record to generate a resume. -->

# PROFESSIONAL EXPERIENCE

## Lennox International

**Position:** Lead Software Development Engineer in Test (Lead SDET)  
**Location:** Carrollton, TX (Dallas-Fort Worth area)  
**Dates:** Mar 2026 - present  
**Company URL:** http://lennox.com  
**Employment:** Contractor from Mar 2026; became a Lennox employee in late May 2026.  
**Summary:** Architect and develop system-testing and hardware-in-the-loop (HIL) automation for the commercial HVAC business.

**Overview:**
Career progression from systems engineering through software engineering and architecture to verification engineering. The current role includes architecture, development, and hardware troubleshooting. The official title includes "Lead"; Luis sometimes omits it when not formally leading a team.

### System Testing Framework
**Duration:** 2026 - present  
**Product/Team:** Commercial HVAC system validation  
**Technologies:** Python, TCP/IP, serial/UART, National Instruments PXI, REST APIs, Azure DevOps, spec-driven development, GitHub Copilot

Laid the foundations for AI-enabled, continuous HIL testing with the automation team in India, management, and the chief validation architect. Phase 1 is in planning and pilot: a web service can schedule and execute tests, replacing an installed Windows application. Its REST API is intended to enable agent-driven execution; agent use is planned, not yet demonstrated.

The Python framework communicates with National Instruments PXI HIL systems over TCP/IP and sends commands and retrieves logs over serial/UART. Uses Azure DevOps directly and through scripts to submit test reports and query or modify work items, including operations not available in the UI. Troubleshoots hardware issues in HIL setups and applies spec-driven development.

As of Dec 2026, estimated personal contribution to the current framework phase is approximately 90% of design and 20% of implementation. These are approximate, time-specific estimates, not measures of the entire team's work.

### Modulated Gas Heating Test Automation
**Duration:** 2026 - present  
**Product/Team:** Core Controller; commercial HVAC  
**Technologies:** Python, hardware-in-the-loop testing

Individually implemented automated tests for modulated gas heating, a new modality of existing gas heating functionality. The tests run in the current release's full regression suite and have identified several medium-severity firmware issues.

### Internal AI Tooling
**Duration:** 2026 - present  
**Technologies:** GitHub Copilot, VS Code, command-line tools, Azure DevOps, scripts, AI skills and harnesses

Designed, implemented, deployed, and promoted a test-failure-analysis skill, currently in limited team use through VS Code and CLI. Designed and maintained skills and scripts for Azure DevOps interactions; the "ADO toolkit" is in design and limited release. Also architects AI usage and harnesses for internal solutions.

---

## Texas Instruments

**Position:** System Engineer; later Software Architect (title-change date unknown)  
**Location:** Dallas, TX  
**Dates:** Nov 2010 - Sep 2025  
**Company URL:** http://education.ti.com  
**Employment:** Dextra Technologies contractor assigned to TI from Nov 2010 through Jun 2018; direct TI employee from Jul 2018 through Sep 2025, in the same position and with the same job description at conversion.  
**Summary:** Design and implement functional models of the client's new products and features.

**Overview:**
Tenure involved an evolution from rapid functional prototyping (building POCs and starter code, thus, reducing time-to-market) and deep systems engineering to technical leadership roles and architectural oversight. Considered the go-to person for bringing low-level hardware emulation and proprietary communication protocols to desktop and web applications. As part of the metrics task force, designed and met code quality metrics with tools like unit tests, code sanitizers, linters and static analyzers. This career progression was formally recognized with an appointment to the first rung of TI's Technical Ladder.

<!-- TI-84 Evo was released after this employment ended. Attribute pre-release
work to the employment period; public product facts do not establish personal impact. -->

### Calculator Web Apps
**Duration:** 2025  
**Product/Team:** TI-84 Evo Online Calculator and TI Connect Evo  
**Technologies:** Javascript, Typescript, Angular, Material UI, SSO, Selenium, WebSerial, Tomcat, InVision, Sketch

Led team that implemented the functionality for 2 web apps: One for USB connectivity with the calculator and another shell for the emulator of the calculator. Serving functions of development lead, scrum master. Reviewed user requirements and wrote technical requirements. Web apps were written in Angular, with libraries compiled from C via Emscripten. For USB connectivity, used WebSerial API.

Took over another team member's reference implementation, continued iterating on it, and planned remaining work across sprints. Personally implemented file-transfer features and other sprint stories as needed. The development and software QA team ranged from approximately four to seven people for around eight months. Responsibilities included sprint planning, backlog grooming, story writing, requirements audits, code review, coordinating product, development, and QA interests, coordinating translation requests and deliveries, announcing deployments, and tracking work by branch and URL.

At departure in Sep 2025, personally estimated the apps were around 90% complete based on remaining backlog work; localization issues were among the more complex remaining items. In around May 2025, a limited teacher beta had been targeted for Nov 2025; whether it occurred on that date is unverified.

**Public product context:** [TI-84 Evo Online Calculator](https://ti84evo.ti.com/84evo), [TI Connect Evo](https://connectevo.ti.com/ticevo). TI announced the TI-84 Evo graphing calculator on [Apr 28, 2026](https://www.prnewswire.com/news-releases/texas-instruments-launches-the-ti-84-evo-graphing-calculator--the-most-advanced-ti-84-ever-built-302755962.html), after this employment ended. No public Evo adoption figure has been verified.

### Calculator Web App Localization
**Duration:** 2025  
**Product/Team:** TI-84 Evo web apps  
**Technologies:** Javascript, Typescript, Angular, Material UI, SSO, Selenium, WebSerial, Tomcat, InVision, Sketch

Reviewed localization work, collected assets, and coordinated periodic translation requests and deliveries. The Angular applications used i18n tools and custom scripts to convert content for the translation workflow.

### Calculator File Transfer Library
**Duration:** 2024-2025  
**Product/Team:** TI-84 Evo web apps  
**Technologies:** Javascript, Typescript, Angular, Material UI, Selenium, InVision, Sketch

Designed and implemented functionality for performing file transfers between 1) Web app and physical calculator using WebSerial API and 2) A webapp that contains an emulated calculator, making the API between both libraries match so they can be a drop-in replacement for each other

Designed and implemented a common interface for the USB/serial communications library and the web emulator. JavaScript, TypeScript, and C layers encoded and decoded CBOR packets, routing them over WebSerial to a physical device or through JavaScript/C APIs that mimic streamed communication with emulated code.

### Calculator Transformation Graphing
**Duration:** 2024-2025  
**Product/Team:** TI-84 Evo calculator firmware  
**Technologies:** C, CUnit, InVision, Sketch

Implemented functionality to support animating graphs on new hardware platform written in C, using the APIs provided by the calculator's tools.

### Calculator Build Environment
**Duration:** 2020-2025  
**Product/Team:** Calculator platform, including TI-84 Evo  
**Technologies:** Javascript, Gulp, CMake, MSBuild, Visual Studio, Python, Node.js, WebAssembly, Mocha, Jenkins

Developed and maintained gulp.js scripts that automated the complex process of invoking disparate platform build tools, such as CMake and MSBuild. Restructured the workflow into parallel Jenkins jobs and rebalanced tasks. From memory, time from starting the build until all artifacts were ready fell from approximately three hours to 45 minutes, roughly a 70-75% reduction; the times and percentage are estimates.

### Communications Library
**Duration:** 2024-2025  
**Product/Team:** TI-84 Evo connectivity and emulation  
**Technologies:** C, Javascript, Emscripten, WebSerial, Kermit, CBOR, pthread, eslint, Mocha, Chai, Istanbul, Google Closure Compiler, Terse, Confluence Wiki

Implemented JavaScript+WebAssembly library that provided a promisified API to communicate web apps with USB-connected calculators and emulated devices via a proprietary communications protocol that uses Kermit and CBOR-encodings

Joined as the second implementer when communications work resumed, then took over as the work expanded into a formal library. Was the primary owner for an estimated 70% of its development cycle. Other team members joined for later UI integration and refinement of API requirements.

### Calculator Device Emulation
**Duration:** 2020-2025  
**Product/Team:** TI-84 Evo web emulator  
**Technologies:** Javascript, C, Emscripten, WebAssembly, SVG, pthread, cUnit, Mocha, Chai, Istanbul, eslint, Google Closure Compiler, Terse, JSObfuscator, Confluence Wiki

Designed and implemented the glue layer and plain JavaScript shell to enable the calculator's embedded application code to work on the web by transpiling to WebAssembly. Coordinated cross-functional team that did development and test for new features. Designed and implemented an automation entry point using WebSockets.

Implemented build steps to compile C code to WebAssembly, an SVG keypad with JavaScript event handlers routed to C, and a display component converting RGB565 pixels to 8888 color values for an HTML canvas.

### Test Automation Framework Integration
**Duration:** 2020, 2025  
**Product/Team:** TI-84 Evo web emulator and automation  
**Technologies:** Javascript, C, Emscripten, WebAssembly, pthread, WebSockets, Node.js, Python, Mocha, Chai

Designed and implemented a WebSocket automation entry point and intermediate server connecting external Python test-driving processes to the JavaScript system under test in the browser.

Abstracted the existing USB API into a protocol-like interface and implemented its WebSocket version. Built a standalone WebSocket relay capable of forwarding packets from one sender to multiple receivers; in practice it was used with one web emulator. Implemented the browser-side stack from WebSocket packet deserialization to the WebAssembly layer. This allowed the automation team's existing Python test scripts, previously limited to physical devices, to exercise cross-compiled firmware in a browser using the same packets that physical-device tests sent over DLL and USB interfaces.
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

Personally implemented an estimated 80% of the application, which was written in Angular and reused ExamCalc work. Managed deployment to the Chrome Web Store and coordinated listing wording and screenshots with the product strategy team. Historical analytics reported millions of unique users from launch until Chrome App support ended; this figure is for the Chrome app, not the web apps.

### TI-Nspire Connect
**Duration:** 2019  
**Product/Team:** TI-Nspire Connect  
**Technologies:** Angular, JavaScript, C, Emscripten, WebUSB  
**URL:** https://nspireconnect.ti.com/nsc/

Designed and implemented the Angular application shell and JavaScript/C glue for cross-compiling NavNet, the TI-Nspire calculator communications library, with Emscripten. Enabled communication with a TI-Nspire CX II device via WebUSB. Internal analytics reported approximately 28,000 distinct users in the first year.

### Automated Test Framework Prototype
**Duration:** 2019  
**Technologies:** Node.js, CucumberJS, Mocha, Selenium WebDriver

Prototyped a browser automation framework for calculator libraries and proposed it for team adoption. The team did not adopt the prototype and continued with its Robot Framework and Python implementations; Selenium remained in use.

### Web Apps Server-Side
**Duration:** 2019  
**Technologies:** Apache HTTP Server, Tomcat, HTTP headers, HTML

Led the team in determining server configuration changes in response to IT security scans, including HTTP header changes and additions to HTML meta tags.

### TI-83 Plus CE ElectronJS App
**Duration:** 2019  
**Product/Team:** French CAPES program  
**Technologies:** ElectronJS, Gentoo Linux

Sole developer of a small installed application providing an ElectronJS shell for a TI-83 Plus CE emulator. The application was deployed for the French CAPES program as part of the Gentoo Linux distribution supplied to teachers.

### ExamCalc Accessibility: TI-84 Plus CE
**Duration:** 2017-2018  
**Technologies:** Z80 assembly, JavaScript, screen readers  
**URL:** https://education.ti.com/en/product-resources/examcalc-software

Worked with a coworker to modify assembly code to generate accessibility events and implemented the first JavaScript integration to convey emulator information to a screen reader. The approach addressed the lack of readily available ARIA elements for the emulated calculator's screen.

### ExamCalc Accessibility: TI-30XS MultiView and TI-108
**Duration:** 2017  
**Technologies:** Optical character recognition (OCR), screen readers  
**URL:** https://education.ti.com/en/product-resources/examcalc-software

Individually implemented OCR-based screen interpretation for screen-reader access to calculator state. OCR was suitable for the less dense, segmented displays, whereas the more complex TI-84 screens used assembly-generated events.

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

Helped establish a shared USB API for a proprietary CARS communication protocol; personally worked on the macOS implementation while a coworker worked on Windows. The team shared Java/JNI integration work; the precise division is no longer clear.

### TI SmartView (Hardware Emulation)
**Duration:** 2013-2016  
**Product/Team:** TI SmartView  
**Technologies:** Hardware Emulation, Java, JavaScript  
**URL:** https://education.ti.com/en/us/products/computer_software/ti-smartview-software/ti-smartview-ce-emulator-software-for-the-ti-84-plus-family/tabs/overview

Wrote and reviewed user requirements. Designed and implemented features related to interacting with emulated hardware. Helped the development team solve memory and performance issues.

In 2013, built a Java/JavaFX prototype shell with one web-based calculator emulator packaged in a JAR. Added Java elements for emulator interaction and an enlarged-screen component that displayed the emulator's screen on a larger Java canvas. SmartView loads separately packaged emulator JARs using reflection, with a web view and JavaFX elements; this architecture continues to ship.

### TI 84 Plus CE ExamCalc
**Duration:** 2013  
**Product/Team:** TI-84 Plus CE ExamCalc  
**Technologies:** eZ80 Emulation, JavaScript, HTML, CSS  
**URL:** https://education.ti.com/en/product-resources/examcalc-software

Implemented emulators for eZ80-based devices. Historical records report client pilots involving 800k users without reported issues; the figure, its scope, and the 2013 date need verification before reuse.

### ExamCalcs TI-84 Plus SE, TI-84 Plus C
**Duration:** 2012-2013  
**Product/Team:** ExamCalcs  
**Technologies:** JavaScript, z80 Assembly  
**URL:** https://education.ti.com/en/product-resources/examcalc-software

Ported and implemented calculator emulators for the web. Adapted Z80 opcodes and emulated the TI-84 Silver Edition and TI-84 Plus C's ASICs. Ported Toshiba T4 CPU emulation from Java and implemented the TI-108 and TI-30MV's ASICs. Also worked on TI-30XS MultiView and, separately, TI-34 MultiView. Historical records report pilots involving 800k users without reported issues; the figure and its scope need verification before reuse.

### TI-34 MultiView ExamCalc
**Duration:** Approximately Dec 2014  
**Product/Team:** ExamCalc, TI-34 MultiView  
**Technologies:** Calculator emulation, Toshiba T4

Used knowledge of the existing architecture and legacy codebase to find the calculator's production binary and port it for ExamCalc without rebuilding the Toshiba T4 assembly. The date is approximate.

### ExamCalc Assessment Context

Public information provides context, not proof that a particular deployment uses code from the projects above:

- In 2021, [TI described an embedded TI-84 Plus CE option](https://web.archive.org/web/20230322221356id_/https://education.ti.com/en/resources/teks/staar-resources-blog) for Texas grade 8 mathematics and Algebra I online STAAR tests. The current [Texas calculator policy](https://txassessmentdocs.atlassian.net/wiki/spaces/ODCCM/pages/2793211397) confirms online calculator availability for specified assessments but does not name ExamCalc.
- The [2024 Kansas Kite Accessibility Manual](https://web.archive.org/web/20240904103152id_/https://ksassessments.org/sites/default/files/documents/Kite/Kite_Accessibility_Manual.pdf) lists embedded TI-84 and TI-30XS emulators for specified assessments. It does not identify them as ExamCalc or establish student usage counts.
- Finland's [Matriculation Examination Board](https://www.ylioppilastutkinto.fi/en/implementation-examination/technical-arrangements-test/auxiliary-applications-test-system) lists TI ExamCalc for TI-Nspire CX II CAS in its test system. Whether that implementation includes the TI-Nspire clipboard work described above is unverified.
- Luis recalls seeing TI-84 and TI-30XS branded calculators in his children's district NWEA MAP assessments in Texas, but does not recall when. This is a firsthand observation, not proof of STAAR use, a usage count, or independent verification of a specific implementation.

### TI-Nspire Mobile Ports
**Duration:** Approximately 2011-2012  
**Product/Team:** TI-Nspire calculator library  
**Technologies:** iOS, Android, Objective-C, native libraries, Bonjour

Worked on event dispatch and coordination between native iOS elements and cross-compiled calculator code; those contributions shipped. Also worked on event handling between Android and calculator code cross-compiled to a shared object, and on an Objective-C Bonjour auto-discovery communications library for iOS. Neither the Android work nor the Bonjour library shipped in a final product.

### TI-Nspire Native Client Prototype
**Duration:** Approximately 2012  
**Product/Team:** TI-Nspire calculator library  
**Technologies:** Google Native Client (NaCl), cross-compilation, C/C++

Worked on a prototype to cross-compile the TI-Nspire library to Google Native Client, modifying compiler parameters and conditionally excluding code for other platforms. The work remained a prototype.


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
**Company URL:** http://en.wikipedia.org/wiki/Digital_Chocolate  
**Summary:** Managed the team doing porting for the US carriers' devices.

Managed a porting development team of approximately six to eight people. Planned work for US carriers including Sprint and Virgin Mobile, coordinated with sales and marketing, and mentored engineers with tutorials and code deep-dives. From recollection, the team delivered on schedule, with schedules that were not especially aggressive. Personally ported titles alongside the team, primarily in Java 2 Micro Edition (J2ME), with some Qualcomm BREW work, particularly for Sprint.

### BREW In-App Purchase Library
**Duration:** 2010  
**Product/Team:** Qualcomm Application Value Billing client module  
**Technologies:** C, C++, BREW

Researched Qualcomm's in-app-purchase APIs and implemented a reusable library abstracting company-specific requirements and preferences, allowing game developers to add purchases more quickly. Worked with the team in Bangalore, India.

### Star Invasion
**Duration:** 2010  
**Product/Team:** Star Invasion / Alien Invaders mobile port  
**Technologies:** J2ME, mobile optimization

Supported porting for small-screened, resource-limited devices and improving performance and footprint for an initial batch of devices. The precise details are based on recollection.

### Rollercoaster Rush Port
**Duration:** 2010  
**Product/Team:** Rollercoaster Rush  
**Technologies:** OpenGL ES, BREW  
**URL:** https://itunes.apple.com/us/app/3d-rollercoaster-rush/id319575672

Made small contributions to the iPhone-to-BREW port, including, from recollection, loading-screen and OpenGL adjustments. The team in Finland performed most of the work.

---

## LemonQuest

**Position:** iPhone Lead Programmer  
**Location:** Salamanca, Spain  
**Dates:** April 2008 to June 2009  
**Company URL:** https://www.ign.com/games/producer/lemonquest  
**Summary:** Developed iPhone games and applications and coordinated development with a geographically distributed team.

### Tool Programmer
**Duration:** 2008  
**Product/Team:** Racing game stage editor  
**Technologies:** Java

Aided in the development of a stage editor for a racing game, done in Java.

### Circulate and Circulate Prologue
**Duration:** 2008  
**Product/Team:** Circulate / Circulate Prologue  
**Technologies:** DirectX, OpenGL ES, OpenAL, iPhone SDK  
**Historical iPhone review URL:** http://www.pocketgamer.co.uk/r/iPhone/Circulate+%28iPhone%29/review.asp?c=11151&tab=tips  
**Prologue announcement:** https://www.pocketgamer.com/circulate-prologue/lemonquest-brings-circulate-prologue-to-the-app-store/

Originally a PC based game; it was ported to the iPhone platform. Game used every user-friendly feature on the iPhone, including its 3D sound capabilities with OpenAL and its accelerometer. Ported the DirectX implementation to the iPhone's OpenGL ES, converting 3D models from quads to triangles. Translated levels originally designed for desktop/mouse to be usable on a touch device.

Implemented an OpenAL 3D-audio library mapping the two-dimensional locations of explosions to left/right and front/back sound positions. From recollection, the full release inherited this functionality from Prologue; the two were separate releases. Historical records say the iPhone game received a Pocket Gamer bronze medal, but the old iPhone review URL now redirects to the home page and the award remains unverified. A later saved review URL is for the Java mobile version, not the iPhone port.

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

Started as a Game Programmer and moved into a lead role around mid-2006. In late 2007 joined an iPhone skunkworks porting team using an unofficial SDK ahead of the official SDK release.

### Blockbreaker for iPhone
**Duration:** 2007-2008  
**Product/Team:** Blockbreaker for iPhone  
**Technologies:** C, OpenGL ES, Objective-C, iPhone

Developed and ported the first prototype for the brick-breaker game using the Celestial framework for iPhone. The Mexico studio's team produced the first successful iPhone prototype across Gameloft worldwide, earning the opportunity to publish the first title and take on more iPhone projects. Used a C implementation of OpenGL ES as the graphics engine and sourced models from other platforms.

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

Wrote the game engine and graphics engine from scratch using C++ and OpenGL ES. Created art for a Big 2 Poker card game for iPhone OS. An older record attributed a DirectX engine port to this project, but that attribution was incorrect.

## iAarti for Katha Films
**Location:** Mexicali, Baja California, Mexico  
**Date:** 2010

Wrote a religious-focused application that shows images, plays sounds and uses the iPhone's accelerometer to interact with the user.

## Radio Lobo Business Directory
**Date:** Approximately 2002  
**Client:** WebCell

Designed and wrote a data-driven business-directory web application for a local radio station.

## Courthouse Reporter
**Date:** Approximately 2002-2003  
**Client:** WebCell

Wrote a server-side scraper that let users subscribe to updates on legal cases.

## Server Monitoring System
**Date:** Approximately 2001-2002  
**Client:** WebCell

Designed and wrote a system that pinged a selected host and sent an SMS if it became unreachable.

## MS2000 Maintenance Manager Translator
**Date:** Approximately 2001-2002  
**Client:** RQCT  
**Technologies:** Microsoft Access, VBA

Refactored and translated Microsoft Access VBA queries and forms.

## soyforaneo.com Prototype
**Date:** Approximately 1999  
**Technologies:** PHP, HTML

Wrote PHP/HTML routines and queries for a data-driven service prototype.

---

# EDUCATION

## Graduate Studies
**Institution:** Centro de Investigación Científica y de Educación Superior de Ensenada (CICESE)  
**Location:** Ensenada, Baja California, Mexico  
**Degree:** Completed coursework toward a master's; degree not awarded  
**Major:** Electronics and Telecommunications with specialization in control systems and automation  
**Dates:** 2002-2005  
**URL:** http://www.cicese.edu.mx/

### Robot Control Over Ethernet
**Date:** 2004
As part of master's dissertation work, researched available RTOS options and developed RT-Linux kernel modules to communicate between a PC performing the PD control algorithm and a driver PC that sent control signals and motor positions over TCP sockets with low latency and minimal jitter to control a two-degree-of-freedom robot arm. The control PC had a Java Swing UI connected to the kernel module via Java Native Interface. The driver PC performed I/O operations directly to a data acquisition card from kernel space. The dissertation was not defended and the degree was not awarded.

## Undergraduate Degree
**Institution:** Instituto Tecnológico y de Estudios Superiores de Monterrey (ITESM)  
**Location:** Monterrey, Nuevo Leon, Mexico  
**Degree:** Bachelor's  
**Major:** Electronics Systems Engineering  
**Dates:** 1997-2001  
**URL:** http://www.itesm.mx/

### Control And Automation Seminar
**Date:** Summer 2001

Attended summer student exchange at the Unversité de Poitiers, France with a focus on control systems engineering.

### Robot Watchdog
**Date:** Summer 1998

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

<!-- An older record lists iOS Persistence and Core Data, iOS Networking with
Swift, UIKit Fundamentals I and II, and Intro to iOS App Development Swift.
Their completion status is unconfirmed; check the Udacity transcript before
listing them as completed courses. -->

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
3. **Keep the career record intact:** Reorder or select experience in a separate tailored resume, not in this source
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
4. **Preserve original:** Keep this file as source of truth; generated resumes are derivatives. Resolve the migration warning above before using affected records.
5. **Diff-friendly:** All content is text-based and version-control friendly

## TODOs for Maintaining This Source

- Review and update summary annually
- Review courses for accuracy; select relevant courses in tailored resumes
- Add new roles/projects within 2 weeks of completion
- Verify all URLs remain active before distributing tailored resumes
