var _____WB$wombat$assign$function_____=function(name){return (globalThis._wb_wombat && globalThis._wb_wombat.local_init && globalThis._wb_wombat.local_init(name))||globalThis[name];};if(!globalThis.__WB_pmw){globalThis.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opener = _____WB$wombat$assign$function_____("opener");
    $(window).on("scroll", function () {
        $(this).scrollTop() > 700 ? $(".backtop").show() : $(".backtop").hide();
    }),
    $(function () {
        $(".dropdown-link").click(function () {
            $(this).next().toggle(),
                $(this).toggleClass("active"),
                $(".dropdown-list:visible").length > 1 && ($(".dropdown-list:visible").hide(), $(this).next().show(), $(".dropdown-link").removeClass("active"), $(this).addClass("active"));
        });
    }),
    $(".nav-link").on("click", function () {
        $(".nav-list li a").removeClass("active"), $(this).addClass("active");
    }),
    $(".header-cate, .cate-btn").on("click", function () {
        $("body").css("overflow", "hidden"),
            $(".category-sidebar").addClass("active"),
            $(".category-close").on("click", function () {
                $("body").css("overflow", "inherit"), $(".category-sidebar").removeClass("active"), $(".backdrop").fadeOut();
            });
    }),
    $(".header-user").on("click", function () {
        $("body").css("overflow", "hidden"),
            $(".nav-sidebar").addClass("active"),
            $(".nav-close").on("click", function () {
                $("body").css("overflow", "inherit"), $(".nav-sidebar").removeClass("active"), $(".backdrop").fadeOut();
            });
    }),
    $(".header-cart, .cart-btn").on("click", function () {
        $("body").css("overflow", "hidden"),
            $(".cart-sidebar").addClass("active"),
            $(".cart-close").on("click", function () {
                $("body").css("overflow", "inherit"), $(".cart-sidebar").removeClass("active"), $(".backdrop").fadeOut();
            });
    }),
    $(".header-user, .header-cart, .header-cate, .cart-btn, .cate-btn").on("click", function () {
        $(".backdrop").fadeIn(),
            $(".backdrop").on("click", function () {
                $(this).fadeOut(), $("body").css("overflow", "inherit"), $(".nav-sidebar").removeClass("active"), $(".cart-sidebar").removeClass("active"), $(".category-sidebar").removeClass("active");
            });
    }),
    $(".coupon-btn").on("click", function () {
        $(this).hide(), $(".coupon-form").css("display", "flex");
    }),
    $(".header-src").on("click", function () {
        $(".header-form").toggleClass("active"), $(this).children(".fa-search").toggleClass("fa-times");
    }),
    $(".wish").on("click", function () {
        $(this).toggleClass("active");
    }),
    $(".product-add").on("click", function () {
       // var e = $(this).next(".product-action");
       // $(this).hide(), e.css("display", "flex");
    }),
	/*
    $(".action-plus").on("click", function () {
        var e = $(this).closest(".product-action").children(".action-input").get(0).value++,
            c = $(this).closest(".product-action").children(".action-minus");
        e > 0 && c.removeAttr("disabled");
    }),
    $(".action-minus").on("click", function () {
        2 == $(this).closest(".product-action").children(".action-input").get(0).value-- && $(this).attr("disabled", "disabled");
    }), */
    $(".review-widget-btn").on("click", function () {
        $(this).next(".review-widget-list").toggle();
    }),
    $(".offer-select").on("click", function () {
        $(this).text("Copied!");
    }),
    $(".modal").on("shown.bs.modal", function (e) {
        $(".preview-slider, .thumb-slider").slick("setPosition", 0);
    }),
    $(".profile-card.schedule").on("click", function () {
        $(".profile-card.schedule").removeClass("active"), $(this).addClass("active");
    }),
    $(".profile-card.contact").on("click", function () {
        $(".profile-card.contact").removeClass("active"), $(this).addClass("active");
    }),
    $(".profile-card.address").on("click", function () {
        $(".profile-card.address").removeClass("active"), $(this).addClass("active");
    }),
    $(".profile-card.payment").on("click", function () {
        $(".profile-card.payment").removeClass("active"), $(this).addClass("active");
    }),
    $(".profile-card.cargo").on("click", function () {
        $(".profile-card.cargo").removeClass("active"), $(this).addClass("active");
    }),
    $(".payment-card.payment").on("click", function () {
        $(".payment-card.payment").removeClass("active"), $(this).addClass("active");
    });

}

/*
     FILE ARCHIVED ON 22:11:56 Sep 15, 2024 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 11:09:31 Dec 10, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  captures_list: 0.37
  exclusion.robots: 0.038
  exclusion.robots.policy: 0.029
  esindex: 0.006
  cdx.remote: 6.637
  LoadShardBlock: 330.744 (3)
  PetaboxLoader3.datanode: 289.882 (4)
  Locations.resolve: 105.451 (2)
  load_resource: 221.733
*/