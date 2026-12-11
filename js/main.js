(function ($) {
    "use strict";

    // Project Details Data
    var projectsData = {
        signature: {
            title: "Signature Analysis System",
            stack: "Python, Spring Boot, PostgreSQL, React, Pytest, Cypress, Azure Blob Storage, Google Gemini AI, Zoom SDK, REST APIs | Tools: Cursor, Lovable",
            desc: "Developed a full-stack AI-powered Signature Analysis platform for individual and business users, enabling secure signature analysis, consultation booking, AI-generated reports, business team management, and comprehensive back-office administration.",
            bullets: [
                "Developed RESTful APIs using Spring Boot for user management, signature analysis, consultations, packages, and business workflows.",
                "Built responsive React interfaces for user onboarding, signature uploads, consultation booking, dashboards, and business management.",
                "Integrated Google Gemini AI to generate draft signature analysis reports based on uploaded signatures.",
                "Implemented secure authentication with JWT, OTP verification, social login, password reset, and role-based access control.",
                "Developed consultation scheduling with calendar, time-slot booking, and Zoom integration for video consultations.",
                "Integrated Azure Blob Storage for secure storage and management of signature images and related media.",
                "Implemented package management, coupon validation, GST calculations, transaction tracking, and comprehensive back-office modules with audit logs and 2FA-protected privacy controls."
            ]
        },
        neoclinix: {
            title: "Neoclinix Application (OpenClinica Migration)",
            stack: "Java, Spring Boot, PostgreSQL, React, JSON, JUnit | Tools: Cursor",
            desc: "Migrated a clinical data management system from OpenClinica to a modern Neoclinix platform with improved performance and UI.",
            bullets: [
                "Developed backend services using Spring Boot for clinical data processing.",
                "Migrated and transformed legacy data into PostgreSQL database.",
                "Built responsive frontend components using React.",
                "Designed REST APIs for seamless frontend-backend integration.",
                "Implemented unit testing using JUnit to ensure application stability."
            ]
        },
        lms: {
            title: "Learning Management Portal (SharePoint)",
            stack: "SharePoint Framework (SPFx), React, TypeScript, SharePoint Online, PnP JS, REST API, JSON | Tools: VS Code, Cursor",
            desc: "Developed a SharePoint-based Learning Management Portal to enable employees to browse courses, enroll in training programs, track learning progress, and manage course completion through an interactive web application.",
            bullets: [
                "Developed a custom SharePoint Framework (SPFx) web part using React and TypeScript.",
                "Built course listing with search, pagination, and responsive user interface.",
                "Implemented course enrollment and user progress tracking with dynamic completion percentages.",
                "Integrated SharePoint Lists for Courses, Chapters, Course Content, and Attendance management.",
                "Developed chapter-wise learning flow with 'Mark as Completed' functionality and automatic progress updates.",
                "Optimized data retrieval using SharePoint REST APIs and PnP JS, and implemented role-based access."
            ]
        },
        mcp: {
            title: "POC Application (MCP Data Integration)",
            stack: "Java, React, Public MCP Servers (Indian Railways & Airlines) | Tools: Cursor",
            desc: "Developed a proof-of-concept application to fetch and display real-time data from MCP servers for Indian Railways and Airlines.",
            bullets: [
                "Integrated external MCP servers to fetch transport-related data.",
                "Developed backend services in Java to process and expose data via APIs.",
                "Built frontend UI using React for dynamic data visualization.",
                "Handled API response parsing, data transformation, and demonstrated real-time data integration capabilities."
            ]
        },
        invoice: {
            title: "Invoice Management Application",
            stack: "Java, Spring Boot, PostgreSQL, React, JSON, JUnit | Tools: Cursor",
            desc: "Developed a full-stack invoice management system to handle billing, records, and transaction tracking.",
            bullets: [
                "Designed RESTful APIs using Spring Boot for invoice operations.",
                "Implemented database design and queries using PostgreSQL.",
                "Built user-friendly frontend using React with full CRUD operations.",
                "Wrote unit tests using JUnit to ensure reliability."
            ]
        },
        college: {
            title: "College Management System",
            stack: "Java 8, Spring Framework, Spring Boot, Hibernate, JPA, MySQL, JSP, Servlets, Maven, JUnit, HTML, CSS, JavaScript, Bootstrap, jQuery",
            desc: "Developed a College Management System providing seamless management of Students, Courses, College, and administrative tasks with a responsive UI and scalable backend.",
            bullets: [
                "Integrated Spring Framework, Spring Boot, Hibernate, and JPA for robust backend development and smooth database interactions.",
                "Built responsive frontend using HTML, CSS, JavaScript, Bootstrap, and jQuery.",
                "Implemented JUnit testing to maintain code quality and reliability."
            ],
            link: "https://github.com/kumaraswamy270/college.git"
        }
    };

    // Open Project Modal on Card Click
    $(".project-card").on("click", function () {
        var key = $(this).data("project");
        var data = projectsData[key];
        if (!data) return;

        $("#projectModalTitle").text(data.title);
        $("#projectModalStack").text(data.stack);
        $("#projectModalDesc").text(data.desc);

        var $bullets = $("#projectModalBullets").empty();
        $.each(data.bullets, function (_, item) {
            $bullets.append($("<li>").addClass("mb-1").text(item));
        });

        var $link = $("#projectModalLink");
        if (data.link) {
            $link.attr("href", data.link).removeClass("d-none");
        } else {
            $link.addClass("d-none");
        }

        $("#projectModal").modal("show");
    });

    // Close mobile navbar on link click
    $(".neon-navbar .nav-link").on("click", function () {
        $(".navbar-collapse").collapse("hide");
    });

    // Static-friendly Contact Form (opens pre-filled mailto)
    $("#staticContactForm").on("submit", function (e) {
        e.preventDefault();
        var name = $("#cName").val().trim();
        var email = $("#cEmail").val().trim();
        var subject = $("#cSubject").val().trim();
        var message = $("#cMessage").val().trim();

        var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
        var mailtoUrl = "mailto:damisettikumarswamy@gmail.com?subject=" +
            encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

        window.location.href = mailtoUrl;
        $("#contactModal").modal("hide");
        this.reset();
    });

})(jQuery);
