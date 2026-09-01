var _____WB$wombat$assign$function_____=function(name){return (globalThis._wb_wombat && globalThis._wb_wombat.local_init && globalThis._wb_wombat.local_init(name))||globalThis[name];};if(!globalThis.__WB_pmw){globalThis.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opener = _____WB$wombat$assign$function_____("opener");
$(document).ready(function() {
        // Set up multi-value templates

        $('.multi-value.field').each(function() {
            var field = $(this);
            var value = field.find('.value').first().clone();
            var valueHtml = value.wrap('<div></div>').parent().html();
            field.data('field-template', valueHtml);
        });


        // Add a value.
        $('form').on('click', '.multi-value .add-value', function(e) {
            e.preventDefault();
            var template = $(this).parents('.field').data('field-template');
            var newValue = $(template);
            newValue.children('input[type="text"]').val(null);
            newValue.children('select').prop('selectedIndex', 0);
            newValue.insertBefore($(this)).trigger('o:value-created');
        });
        
        // Remove a value.
        $('form').on('click', '.multi-value .remove-value', function(e) {
            e.preventDefault();
            $(this).closest('.value').remove();
        });
});
}

/*
     FILE ARCHIVED ON 14:32:34 Dec 02, 2025 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 00:51:37 Sep 01, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  capture_cache.get: 0.361
  load_resource: 136.634
  PetaboxLoader3.resolve: 52.903
  PetaboxLoader3.datanode: 83.274
*/