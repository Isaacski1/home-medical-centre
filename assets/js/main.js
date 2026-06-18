(function ($) {
  'use strict';

  /*
  |--------------------------------------------------------------------------
  | Template Name: Medilo
  | Author: ThemeServices
  | Version: 1.0.0
  |--------------------------------------------------------------------------
  |--------------------------------------------------------------------------
  | TABLE OF CONTENTS:
  |--------------------------------------------------------------------------
  |
  | 1. Preloader
  | 2. Mobile Menu
  | 3. Sticky Header
  | 4. Dynamic Background
  | 5. Slick Slider
  | 6. Modal Video
  | 7. Scroll Up
  | 8. Counter Animation
  | 9. Tabs
  | 10. Progress Bar
  | 11. Review
  | 
  */

  /*--------------------------------------------------------------
    Scripts initialization
  --------------------------------------------------------------*/
  $.exists = function (selector) {
    return $(selector).length > 0;
  };

  $(window).on('load', function () {
    preloader();
  });

  $(function () {
    mainNav();
    stickyHeader();
    dynamicBackground();
    counterInit();
    slickInit();
    modalVideo();
    scrollUp();
    tabs();
    progressBar();
    siteSearch();
    captchaInit();
    review();

    if ($.exists('.wow')) {
      new WOW().init();
    }
  });

  $(window).on('scroll', function () {
    showScrollUp();
  });

  /*--------------------------------------------------------------
    1. Preloader
  --------------------------------------------------------------*/
  function preloader() {
    $('.cs_preloader').fadeOut();
    $('cs_preloader_in').delay(150).fadeOut('slow');
  }

  /*--------------------------------------------------------------
    2. Mobile Menu
  --------------------------------------------------------------*/
  function mainNav() {
    $('.cs_nav').append('<span class="cs_menu_toggle"><span></span></span>');
    $('.menu-item-has-children').append(
      '<span class="cs_menu_dropdown_toggle"><span></span></span>',
    );
    $('.cs_menu_toggle').on('click', function () {
      $(this)
        .toggleClass('cs_toggle_active')
        .siblings('.cs_nav_list')
        .toggleClass('cs_active');
    });
    $('.cs_menu_toggle')
      .parents('body')
      .find('.cs_side_header')
      .addClass('cs_has_main_nav');
    $('.cs_menu_toggle')
      .parents('body')
      .find('.cs_toolbox')
      .addClass('cs_has_main_nav');
    $('.cs_menu_dropdown_toggle').on('click', function () {
      $(this).toggleClass('active').siblings('ul').slideToggle();
      $(this).parent().toggleClass('active');
    });

    /* Search Toggle */
    $('.cs_search_toggle').on('click', function () {
      $('.cs_header_search_form').toggleClass('active');
    });
  }

  /*--------------------------------------------------------------
    Header Site Search
  --------------------------------------------------------------*/
  function siteSearch() {
    var searchIndex = [
      {
        title: 'Home',
        url: 'index.html',
        terms: ['home', 'homepage', 'home medical centre', 'clinic'],
      },
      {
        title: 'About',
        url: 'about.html',
        terms: ['about', 'about us', 'clinic story', 'mission', 'who we are'],
      },
      {
        title: 'Services',
        url: 'service.html',
        terms: ['service', 'services', 'care', 'treatment', 'clinic services'],
      },
      {
        title: 'Family Medicine',
        url: 'service-details.html?service=family-medicine',
        terms: ['family medicine', 'primary care', 'general consultation', 'doctor visit', 'fever', 'malaria', 'cough'],
      },
      {
        title: 'Health Screening',
        url: 'service-details.html?service=health-screening',
        terms: ['health screening', 'screening', 'checkup', 'check up', 'medical check', 'wellness'],
      },
      {
        title: 'Blood Testing',
        url: 'service-details.html?service=blood-testing',
        terms: ['blood test', 'blood testing', 'lab', 'laboratory', 'diagnostics', 'test results'],
      },
      {
        title: 'Minor Procedures',
        url: 'service-details.html?service=minor-procedures',
        terms: ['minor procedure', 'wound', 'dressing', 'suture', 'injection', 'abscess'],
      },
      {
        title: 'Specialist Referrals',
        url: 'service-details.html?service=specialist-referrals',
        terms: ['referral', 'specialist', 'hospital referral', 'refer'],
      },
      {
        title: "Women's Health",
        url: 'service-details.html?service=womens-health',
        terms: ['women', "women's health", 'antenatal', 'pregnancy', 'family planning', 'menstrual'],
      },
      {
        title: "Men's Health",
        url: 'service-details.html?service=mens-health',
        terms: ['men', "men's health", 'male health', 'urinary', 'sexual health'],
      },
      {
        title: 'Heart Health',
        url: 'service-details.html?service=heart-health',
        terms: ['heart', 'heart health', 'cardiology', 'blood pressure', 'hypertension', 'ecg', 'chest pain'],
      },
      {
        title: 'Doctors',
        url: 'doctors.html',
        terms: ['doctor', 'doctors', 'team', 'medical team', 'clinicians'],
      },
      {
        title: 'Dr. Ama Owusu',
        url: 'doctor-details.html?doctor=ama-owusu',
        terms: ['ama', 'ama owusu', 'family doctor', 'primary care doctor'],
      },
      {
        title: 'Dr. Kofi Boateng',
        url: 'doctor-details.html?doctor=kofi-boateng',
        terms: ['kofi', 'kofi boateng', 'dental doctor', 'dentist', 'dental surgeon'],
      },
      {
        title: 'Dr. Akosua Mensah',
        url: 'doctor-details.html?doctor=akosua-mensah',
        terms: ['akosua', 'akosua mensah', 'women doctor', 'antenatal doctor'],
      },
      {
        title: 'Dr. Kwame Asante',
        url: 'doctor-details.html?doctor=kwame-asante',
        terms: ['kwame', 'kwame asante', 'heart doctor', 'cardiology doctor', 'hypertension doctor'],
      },
      {
        title: 'Dr. Efua Addo',
        url: 'doctor-details.html?doctor=efua-addo',
        terms: ['efua', 'efua addo', 'child doctor', 'paediatrician', 'pediatrician'],
      },
      {
        title: 'Dr. Yaw Osei',
        url: 'doctor-details.html?doctor=yaw-osei',
        terms: ['yaw', 'yaw osei', 'surgery doctor', 'minor procedures doctor'],
      },
      {
        title: 'Dr. Abena Osei',
        url: 'doctor-details.html?doctor=abena-osei',
        terms: ['abena', 'abena osei', 'lab doctor', 'diagnostics doctor'],
      },
      {
        title: 'Dr. Kojo Mensah',
        url: 'doctor-details.html?doctor=kojo-mensah',
        terms: ['kojo', 'kojo mensah', 'eye doctor', 'eye care', 'vision'],
      },
      {
        title: 'Appointments',
        url: 'appointments.html',
        terms: ['appointment', 'appointments', 'booking', 'book', 'book a visit', 'schedule'],
      },
      {
        title: 'Contact',
        url: 'contact.html',
        terms: ['contact', 'phone', 'call', 'location', 'whatsapp', '0549175604'],
      },
      {
        title: 'Health Insights',
        url: 'blog.html',
        terms: ['blog', 'insights', 'health tips', 'article', 'news'],
      },
    ];

    $('.cs_header_search_form').on('submit', function (event) {
      event.preventDefault();
      var $field = $(this).find('.cs_header_search_field');
      var query = $.trim($field.val()).toLowerCase();

      if (!query) {
        $field.focus();
        return;
      }

      var exactMatch = searchIndex.find(function (item) {
        return item.terms.some(function (term) {
          return query === term;
        });
      });
      var partialMatch = searchIndex.find(function (item) {
        return item.terms.some(function (term) {
          return term.indexOf(query) !== -1 || query.indexOf(term) !== -1;
        });
      });
      var match = exactMatch || partialMatch;

      if (match) {
        window.location.href = match.url;
      } else {
        window.location.href = 'service.html?search=' + encodeURIComponent(query);
      }
    });
  }

  /*--------------------------------------------------------------
    3. Sticky Header
  --------------------------------------------------------------*/
  function stickyHeader() {
    var $window = $(window);
    var lastScrollTop = 0;
    var $header = $('.cs_sticky_header');
    var headerHeight = $header.outerHeight() + 20;

    $window.scroll(function () {
      var windowTop = $window.scrollTop();

      if (windowTop >= headerHeight) {
        $header.addClass('cs_gescout_sticky');
      } else {
        $header.removeClass('cs_gescout_sticky');
        $header.removeClass('cs_gescout_show');
      }

      if ($header.hasClass('cs_gescout_sticky')) {
        if (windowTop < lastScrollTop) {
          $header.addClass('cs_gescout_show');
        } else {
          $header.removeClass('cs_gescout_show');
        }
      }
      lastScrollTop = windowTop;
    });
  }

  /*--------------------------------------------------------------
    4. Dynamic Background
  --------------------------------------------------------------*/
  function dynamicBackground() {
    $('[data-src]').each(function () {
      var src = $(this).attr('data-src');
      $(this).css({
        'background-image': 'url(' + src + ')',
      });
    });
  }

  /*--------------------------------------------------------------
    5. Slick Slider
  --------------------------------------------------------------*/
  function slickInit() {
    if ($.exists('.cs_slider')) {
      $('.cs_slider').each(function () {
        // Slick Variable
        var $ts = $(this).find('.cs_slider_container');
        var $slickActive = $(this).find('.cs_slider_wrapper');
        // Auto Play
        var autoPlayVar = parseInt($ts.attr('data-autoplay'), 10);
        // Auto Play Time Out
        var autoplaySpdVar = 3000;
        if (autoPlayVar > 1) {
          autoplaySpdVar = autoPlayVar;
          autoPlayVar = 1;
        }
        // Slide Change Speed
        var speedVar = parseInt($ts.attr('data-speed'), 10);
        // Slider Loop
        var loopVar = Boolean(parseInt($ts.attr('data-loop'), 10));
        // Slider Center
        var centerVar = Boolean(parseInt($ts.attr('data-center'), 10));
        // Variable Width
        var variableWidthVar = Boolean(
          parseInt($ts.attr('data-variable-width'), 10),
        );
        // Pagination
        var paginaiton = $(this)
          .find('.cs_pagination')
          .hasClass('cs_pagination');
        // Slide Per View
        var slidesPerView = $ts.attr('data-slides-per-view');
        if (slidesPerView == 1) {
          slidesPerView = 1;
        }
        if (slidesPerView == 'responsive') {
          var slidesPerView = parseInt($ts.attr('data-add-slides'), 10);
          var lgPoint = parseInt($ts.attr('data-lg-slides'), 10);
          var mdPoint = parseInt($ts.attr('data-md-slides'), 10);
          var smPoint = parseInt($ts.attr('data-sm-slides'), 10);
          var xsPoing = parseInt($ts.attr('data-xs-slides'), 10);
        }
        // Fade Slider
        var fadeVar = parseInt($($ts).attr('data-fade-slide'));
        fadeVar === 1 ? (fadeVar = true) : (fadeVar = false);

        // Slick Active Code
        $slickActive.slick({
          autoplay: autoPlayVar,
          dots: paginaiton,
          centerPadding: '28%',
          speed: speedVar,
          infinite: loopVar,
          autoplaySpeed: autoplaySpdVar,
          centerMode: centerVar,
          fade: fadeVar,
          prevArrow: $(this).find('.cs_left_arrow'),
          nextArrow: $(this).find('.cs_right_arrow'),
          appendDots: $(this).find('.cs_pagination'),
          slidesToShow: slidesPerView,
          variableWidth: variableWidthVar,
          swipeToSlide: true,
          responsive: [
            {
              breakpoint: 1600,
              settings: {
                slidesToShow: lgPoint,
              },
            },
            {
              breakpoint: 1200,
              settings: {
                slidesToShow: mdPoint,
              },
            },
            {
              breakpoint: 992,
              settings: {
                slidesToShow: smPoint,
              },
            },
            {
              breakpoint: 768,
              settings: {
                slidesToShow: xsPoing,
              },
            },
          ],
        });
      });
    }

    // Product Single Slider
    $('.cs_hero_slider_thumb').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: false,
      asNavFor: '.cs_hero_slider_nav',
      speed: 1000,
    });

    $('.cs_hero_slider_nav').slick({
      slidesToShow: 3,
      slidesToScroll: 1,
      asNavFor: '.cs_hero_slider_thumb',
      focusOnSelect: true,
      arrows: false,
      vertical: true,
      responsive: [
        {
          breakpoint: 991,
          settings: {
            vertical: false,
          },
        },
      ],
    });
  }

  /*--------------------------------------------------------------
    6. Modal Video
  --------------------------------------------------------------*/
  function modalVideo() {
    if ($.exists('.cs_video_open')) {
      $('body').append(`
        <div class="cs_video_popup">
          <div class="cs_video_popup-overlay"></div>
          <div class="cs_video_popup-content">
            <div class="cs_video_popup-layer"></div>
            <div class="cs_video_popup-container">
              <div class="cs_video_popup-align">
                <div class="embed-responsive embed-responsive-16by9">
                  <iframe class="embed-responsive-item" src="about:blank"></iframe>
                </div>
              </div>
              <div class="cs_video_popup-close"></div>
            </div>
          </div>
        </div>
      `);
      $(document).on('click', '.cs_video_open', function (e) {
        e.preventDefault();
        var video = $(this).attr('href');

        $('.cs_video_popup-container iframe').attr('src', `${video}`);

        $('.cs_video_popup').addClass('active');
      });
      $('.cs_video_popup-close, .cs_video_popup-layer').on(
        'click',
        function (e) {
          $('.cs_video_popup').removeClass('active');
          $('html').removeClass('overflow-hidden');
          $('.cs_video_popup-container iframe').attr('src', 'about:blank');
          e.preventDefault();
        },
      );
    }
  }

  /*--------------------------------------------------------------
    7. Scroll Up
  --------------------------------------------------------------*/
  function scrollUp() {
    $('.cs_scrollup').on('click', function (e) {
      e.preventDefault();
      $('html,body').animate(
        {
          scrollTop: 0,
        },
        0,
      );
    });
  }

  /* For Scroll Up */
  function showScrollUp() {
    let scroll = $(window).scrollTop();
    if (scroll >= 350) {
      $('.cs_scrollup').addClass('cs_scrollup_show');
    } else {
      $('.cs_scrollup').removeClass('cs_scrollup_show');
    }
  }

  /*--------------------------------------------------------------
    8. Counter Animation
  --------------------------------------------------------------*/
  function counterInit() {
    if ($.exists('.odometer')) {
      $(window).on('scroll', function () {
        function winScrollPosition() {
          var scrollPos = $(window).scrollTop(),
            winHeight = $(window).height();
          var scrollPosition = Math.round(scrollPos + winHeight / 1.2);
          return scrollPosition;
        }

        $('.odometer').each(function () {
          var elemOffset = $(this).offset().top;
          if (elemOffset < winScrollPosition()) {
            $(this).html($(this).data('count-to'));
          }
        });
      });
    }
  }

  /*--------------------------------------------------------------
    9. Tabs
  --------------------------------------------------------------*/
  function tabs() {
    $('.cs_tabs .cs_tab_links a').on('click', function (e) {
      var currentAttrValue = $(this).attr('href');
      $('.cs_tabs ' + currentAttrValue)
        .fadeIn(400)
        .siblings()
        .hide();
      $(this).parents('li').addClass('active').siblings().removeClass('active');
      e.preventDefault();
    });
  }

  /*--------------------------------------------------------------
    10. Progress Bar
  --------------------------------------------------------------*/
  function progressBar() {
    $('.cs_progress').each(function () {
      var progressPercentage = $(this).data('progress') + '%';
      $(this).find('.cs_progress_in').css('width', progressPercentage);
    });
  }

  /*--------------------------------------------------------------
    11. Review
  --------------------------------------------------------------*/
  function review() {
    $('.cs_rating').each(function () {
      var review = $(this).data('rating');
      var reviewVal = review * 20 + '%';
      $(this).find('.cs_rating_percentage').css('width', reviewVal);
    });
  }

  /* Contact form captcha */
  function captchaInit() {
    function generateCaptchaCode() {
      var characters = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
      var code = '';
      for (var i = 0; i < 6; i++) {
        code += characters.charAt(Math.floor(Math.random() * characters.length));
      }
      return code;
    }

    function setCaptcha($form) {
      var code = generateCaptchaCode();
      var $display = $form.find('.cs_code_input');
      $display.text(code).attr('data-code', code);
      $form.find('[name="code"]').val('').removeClass('cs_form_field_error');
      $form.find('.cs_form_error').remove();
    }

    $('.cs_contact_form').each(function () {
      var $form = $(this);
      if ($form.find('.cs_code_input').length) {
        setCaptcha($form);
      }
    });

    $(document).on('click', '.cs_captcha_refresh', function () {
      setCaptcha($(this).closest('.cs_contact_form'));
    });
  }

  /* WhatsApp contact form */
  $('.cs_contact_form').on('submit', function (e) {
    e.preventDefault();

    const form = $(this);
    const captchaField = form.find('[name="code"]');
    const captchaDisplay = form.find('.cs_code_input');
    const captchaValue = captchaDisplay.attr('data-code') || captchaDisplay.text();
    const captchaAnswer = captchaField.val();

    form.find('.cs_form_error').remove();
    form.find('.cs_form_field').removeClass('cs_form_field_error');

    if (captchaDisplay.length && captchaField.length) {
      if (!captchaAnswer || captchaAnswer.trim().toLowerCase() !== captchaValue.trim().toLowerCase()) {
        captchaField.addClass('cs_form_field_error');
        form.find('.cs_captcha_box').after('<p class="cs_form_error">Please type the code exactly as shown.</p>');
        captchaField.focus();
        return;
      }
    }

    const name = form.find('[name="name"]').val() || 'Not provided';
    const email = form.find('[name="email"]').val() || 'Not provided';
    const phone = form.find('[name="phone"]').val() || 'Not provided';
    const subject = form.find('[name="subject"]').val() || 'Clinic enquiry';
    const message = form.find('[name="message"]').val() || 'No message provided';
    const whatsappNumber = '233549175604';
    const whatsappMessage = [
      'New appointment request from Home Medical Centre website',
      '',
      'Name: ' + name,
      'Phone: ' + phone,
      'Email: ' + email,
      'Subject: ' + subject,
      'Message: ' + message,
    ].join('\n');

    window.open('https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(whatsappMessage), '_blank');
  });

})(jQuery); // End of use strict
