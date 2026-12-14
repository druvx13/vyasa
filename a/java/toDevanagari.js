function toDevanagari() {
    "use strict"; /*Strict mode changes previously accepted "bad syntax" into real errors.*/
    /*jslint plusplus: true */

//get input
    var inp = document.getElementById("romin").value;
    //get type of transliteration
    var transChoice = document.getElementById('SelectTranSchemeRom').value;
    
    /////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////// Harvard-Kyoto ///////////////////////////////////
    /////////////////////////////////////////////////////////////////////////////////
    
    function HKtoIAST(x) {
        
        //vowels
        x = x.replace(/A/g, "ā"); 
        x = x.replace(/I/g, "ī");
        x = x.replace(/U/g, "ū");
        x = x.replace(/lRR/g, "ḹ");
        x = x.replace(/lR/g, "ḷ");
        x = x.replace(/RR/g, "ṝ");
        x = x.replace(/R/g, "ṛ");

        
        //ansuvara and visarga
        x = x.replace(/M/g, "ṃ"); 
        x = x.replace(/H/g, "ḥ");
        
        //nasals
        x = x.replace(/G/g, "ṅ"); 
        x = x.replace(/J/g, "ñ");
        x = x.replace(/N/g, "ṇ");

        //cerebral
        x = x.replace(/T/g, "ṭ");
        x = x.replace(/D/g, "ḍ");
  
        //sibilants
        x = x.replace(/z/g, "ś");
        x = x.replace(/S/g, "ṣ");
        
        return x;
    }
    
    
    if(transChoice == "HK") {
        inp = HKtoIAST(inp);
        //inp = inp.replace(/ē/g, "e");
        //console.log(inp);
    }
    
    /////////////////////////////////////////////////////////////////////////////////
    ///////////////////////////////      ITRANS   ///////////////////////////////////
    /////////////////////////////////////////////////////////////////////////////////
    
    
        function ITRANStoIAST(x) {
       
        
        //vowels
        x = x.replace(/LLI/g, "ḹ");
        x = x.replace(/L\^I/g, "ḹ");
        
        x = x.replace(/LLi/g, "ḷ");
        x = x.replace(/L\^i/g, "ḷ");
        
        
        x = x.replace(/RRI/g, "ṝ");
        x = x.replace(/R\^I/g, "ṝ");
        
        x = x.replace(/RRi/g, "ṛ");
        x = x.replace(/R\^i/g, "ṛ");
        
        x = x.replace(/A/g, "ā");
        x = x.replace(/aa/g, "ā");
        
        x = x.replace(/I/g, "ī");
        x = x.replace(/ii/g, "ī");
        x = x.replace(/ee/g, "ī");
        
        x = x.replace(/U/g, "ū");
        x = x.replace(/uu/g, "ū");

        
        //ansuvara and visarga
        x = x.replace(/M/g, "ṃ"); 
        x = x.replace(/\.n/g, "ṃ"); 
        x = x.replace(/\.m/g, "ṃ"); 
        
        x = x.replace(/H/g, "ḥ");
        
        //avagraha
		x = x.replace(/\.a/g, "\u02bc");
        
        //candrabindu
        x = x.replace(/\.N/g, "\uf141");
        
        //nasals
        x = x.replace(/~N/g, "ṅ"); 
        x = x.replace(/~n/g, "ñ");
        x = x.replace(/N/g, "ṇ");

        //cerebral
        x = x.replace(/T/g, "ṭ");
        x = x.replace(/D/g, "ḍ");
        
        //palatal
        x = x.replace(/ch/g, "c");
        x = x.replace(/Ch/g, "ch");
        
        //semivowels
         x = x.replace(/w/g, "v");
  
        //sibilants
        x = x.replace(/sh/g, "ś");
        x = x.replace(/Sh/g, "ṣ");
        
        //irregular clusters
        x = x.replace(/x/g, "kṣ");
        x = x.replace(/GY/g, "jñ");
        
        return x;
    }
    
    
    if(transChoice == "ITRANS") {
        inp = ITRANStoIAST(inp);
        //inp = inp.replace(/ē/g, "e");
        //console.log(inp);
    }
    
    /////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////// ISO 15919 ///////////////////////////////////////
    /////////////////////////////////////////////////////////////////////////////////
    
    //IAST ISO
    
    //e	ē   \\u0065 \\u0113
    //o	ō   \\u006F  \\u014D
    //ṃ	ṁ   \\u1E43  \\u1E41
    //ṛ	r̥	
    //ṝ	r̥̄	
    //ḷ	l̥	
    //ḹ	l̥̄	
    //console.log(inp);
    
    function ISOtoIAST(x) {
        x = x.replace(/ē/g, "e");
        x = x.replace(/ō/g, "o");
        x = x.replace(/ṁ/g, "ṃ");
        x = x.replace(/r̥̄/g, "ṝ");
        x = x.replace(/r̥/g, "ṛ");
        x = x.replace(/l̥̄/g, "ḹ");
        x = x.replace(/l̥/g, "ḷ");
        x = x.replace(/m\u0310/g, "\uf141"); //candrabindu of iso to iast candrabindu
        
        return x;
    }

    if(transChoice == "ISO") {
        inp = ISOtoIAST(inp);
        //inp = inp.replace(/ē/g, "e");
        //console.log(inp);
    }
    
    /////////////////////////////////////////////////////////////////////////////////
    ///////////////////////////////    IAST   ///////////////////////////////////////
    /////////////////////////////////////////////////////////////////////////////////
    
    //convert to lower case;
    inp = inp.toLowerCase();
    //convert to Unicode Hex
    inp = "\\u0020" + toUni(inp);  //add space

    

    var rVow = ['\\u0061', '\\u0101', '\\u0069', '\\u012b', '\\u0075', '\\u016b', '\\u1e5b', '\\u1e5d',
               '\\u0065', '\\u0061\\u0069', '\\u006f', '\\u0061\\u0075', '\\u1e37',
               '\\u1e39', '\\u1e43', '\\u1e25'];



    //-------------- Start Conversion ---------------//



		//Words starting with vowels
        //dipthongs
    inp = inp.replace(/\\u0020\\u0065/g, "\\u0020\\u090f");             //if 'e' preceeded by space
    inp = inp.replace(/\\u000a\\u0065/g, "\\u000a\\u090f");             //if 'e' preceeded by new line
    inp = inp.replace(/\\u0020\\u0061\\u0069/g, "\\u0020\\u0910");       //if 'ai' preceeded by space
    inp = inp.replace(/\\u000a\\u0061\\u0069/g, "\\u000a\\u0910");       //if 'ai' preceeded by new line
    inp = inp.replace(/\\u0020\\u006f/g, "\\u0020\\u0913");        //if 'o' preceeded by space
    inp = inp.replace(/\\u000a\\u006f/g, "\\u000a\\u0913");        //if '' preceeded by new line
    inp = inp.replace(/\\u0020\\u0061\\u0075/g, "\\u0020\\u0914");       //if 'au' preceeded by space
    inp = inp.replace(/\\u000a\\u0061\\u0075/g, "\\u000a\\u0914");       //if 'au' preceeded by space
    
	
//Words starting with vowels
    //Simple vowels
    inp = inp.replace(/\\u0020\\u0061/g, "\\u0020\\u0905");       //if 'a' preceeded by space
    inp = inp.replace(/\\u000a\\u0061/g, "\\u000a\\u0905");
    inp = inp.replace(/\\u0020\\u0101/g, "\\u0020\\u0906");       //if 'aa' preceeded by space
    inp = inp.replace(/\\u000a\\u0101/g, "\\u000a\\u0906");
    inp = inp.replace(/\\u0020\\u0069/g, "\\u0020\\u0907");       //if 'i' preceeded by space
    inp = inp.replace(/\\u000a\\u0069/g, "\\u000a\\u0907");
    inp = inp.replace(/\\u0020\\u012b/g, "\\u0020\\u0908");       //if 'ī' preceeded by space
    inp = inp.replace(/\\u000a\\u012b/g, "\\u000a\\u0908");
    inp = inp.replace(/\\u0020\\u0075/g, "\\u0020\\u0909");       //if 'u' preceeded by space
    inp = inp.replace(/\\u000a\\u0075/g, "\\u000a\\u0909");
    inp = inp.replace(/\\u0020\\u016b/g, "\\u0020\\u090a");       //if 'ū' preceeded by space
    inp = inp.replace(/\\u000a\\u016b/g, "\\u000a\\u090a");
    inp = inp.replace(/\\u0020\\u1e5b/g, "\\u0020\\u090b");       //if 'ṛ' preceeded by space
    inp = inp.replace(/\\u000a\\u1e5b/g, "\\u000a\\u090b");
    inp = inp.replace(/\\u0020\\u1e5d/g, "\\u0020\\u0960");       //if 'ṝ' preceeded by space
    inp = inp.replace(/\\u000a\\u1e5d/g, "\\u000a\\u0960");
    inp = inp.replace(/\\u0020\\u1e37/g, "\\u0020\\u090c");       //if 'ḷ' preceeded by space
    inp = inp.replace(/\\u000a\\u1e37/g, "\\u000a\\u090c");
    inp = inp.replace(/\\u0020\\u1e39/g, "\\u0020\\u0961");       //if 'ḹ' preceeded by space
    inp = inp.replace(/\\u000a\\u1e39/g, "\\u000a\\u0961");



    // function to replace symbol with replacement if following letter in class
    function followed(param, symbol, replacement) {
        var i;
/*
var find = 'abc';
var re = new RegExp(find, 'g');

str = str.replace(re, '');
*/
        
        for (i = 0; i < rVow.length; i++) {

            param = param.split(symbol + rVow[i]).join(replacement + rVow[i]);
        }

        return param;
    }
    
    //Non-final consonants
    //If subsequent letter in rVow then replace
    
    inp = followed(inp, "\\u006b\\u0068", "\\u0916"); //kh
    inp = followed(inp, "\\u006b", "\\u0915");        //k
    inp = followed(inp, "\\u0067\\u0068", "\\u0918"); //gh
    inp = followed(inp, "\\u0067", "\\u0917");        //g
    inp = followed(inp, "\\u1e45", "\\u0919"); //gutteral nasal
    
    inp = followed(inp, "\\u0063\\u0068", "\\u091b"); //ch
    inp = followed(inp, "\\u0063", "\\u091a"); //c
    inp = followed(inp, "\\u006a\\u0068", "\\u091d"); //jh
    inp = followed(inp, "\\u006a", "\\u091c"); //j
    inp = followed(inp, "\\u00f1", "\\u091e"); //ñ
    
    inp = followed(inp, "\\u1e6d\\u0068", "\\u0920"); //ṭh
    inp = followed(inp, "\\u1e6d", "\\u091f"); //ṭ
    inp = followed(inp, "\\u1e0d\\u0068", "\\u0922"); //ḍh
    inp = followed(inp, "\\u1e0d", "\\u0921"); //ḍ
    inp = followed(inp, "\\u1e47", "\\u0923"); //ṇ
    
    inp = followed(inp, "\\u0074\\u0068", "\\u0925"); //th
    inp = followed(inp, "\\u0074", "\\u0924"); //t
    inp = followed(inp, "\\u0064\\u0068", "\\u0927"); //dh
    inp = followed(inp, "\\u0064", "\\u0926"); //d
    inp = followed(inp, "\\u006e", "\\u0928"); //n
    
    inp = followed(inp, "\\u0070\\u0068", "\\u092b"); //ph
    inp = followed(inp, "\\u0070", "\\u092a"); //p
    inp = followed(inp, "\\u0062\\u0068", "\\u092d"); //bh
    inp = followed(inp, "\\u0062", "\\u092c"); //b
    inp = followed(inp, "\\u006d", "\\u092e"); //m
    
    inp = followed(inp, "\\u0079", "\\u092f"); //y
    inp = followed(inp, "\\u0072", "\\u0930"); //r
    inp = followed(inp, "\\u006c", "\\u0932"); //l
    inp = followed(inp, "\\u0076", "\\u0935"); //v
    inp = followed(inp, "\\u015b", "\\u0936"); //ś
    inp = followed(inp, "\\u1e63", "\\u0937"); //ṣ
    inp = followed(inp, "\\u0073", "\\u0938"); //s
    inp = followed(inp, "\\u0068", "\\u0939"); //h
    
    
    //Medial Vowels
    
    //dipthongs first
    inp = inp.replace(/\\u0065/g, "\\u0947");   //e
    inp = inp.replace(/\\u0061\\u0069/g, "\\u0948");   //ai
    inp = inp.replace(/\\u006f/g, "\\u094b");   //o
    inp = inp.replace(/\\u0061\\u0075/g, "\\u094c");   //au
    
    inp = inp.replace(/\\u0069/g, "\\u093f");   //i
    //simple vowels
    
    inp = inp.replace(/\\u0101/g, "\\u093e");   //ā
    inp = inp.replace(/\\u012b/g, "\\u0940");   //ī
    inp = inp.replace(/\\u0075/g, "\\u0941");   //u
    inp = inp.replace(/\\u016b/g, "\\u0942");   //ū
    inp = inp.replace(/\\u1e5b/g, "\\u0943");   //ṛ
    inp = inp.replace(/\\u1e5d/g, "\\u0944");   //ṝ
    
    
    inp = inp.replace(/\\u1e37/g, "\\u0962");   //ḷ
    inp = inp.replace(/\\u1e39/g, "\\u0963");   //ḹ
    inp = inp.replace(/\\u1e43/g, "\\u0902");   //ṃ
    inp = inp.replace(/\\u1e41/g, "\\u0902");   //ṃ (dot above)
    inp = inp.replace(/\\u1e25/g, "\\u0903");   //ḥ

    
    //final consonants
    inp = inp.replace(/\\u006b\\u0068/g, "\\u0916\\u094d");  //kh
    inp = inp.replace(/\\u006b/g, "\\u0915\\u094d");  //k
    inp = inp.replace(/\\u0067\\u0068/g, "\\u0918\\u094d"); //gh
    inp = inp.replace(/\\u0067/g, "\\u0917\\u094d"); //g
    inp = inp.replace(/\\u1e45/g, "\\u0919\\u094d"); //ṅ
    
    inp = inp.replace(/\\u0063\\u0068/g, "\\u091b\\u094d"); //ch
    inp = inp.replace(/\\u0063/g, "\\u091a\\u094d"); //c
    inp = inp.replace(/\\u006a\\u0068/g, "\\u091d\\u094d");//jh
    inp = inp.replace(/\\u006a/g, "\\u091c\\u094d"); //j
    inp = inp.replace(/\\u00f1/g, "\\u091e\\u094d");//ñ
    
    inp = inp.replace(/\\u1e6d\\u0068/g, "\\u0920\\u094d");//ṭh
    inp = inp.replace(/\\u1e6d/g, "\\u091f\\u094d");//ṭ
    inp = inp.replace(/\\u1e0d\\u0068/g, "\\u0922\\u094d");//ḍh
    inp = inp.replace(/\\u1e0d/g, "\\u0921\\u094d");//ḍ
    inp = inp.replace(/\\u1e47/g, "\\u0923\\u094d");//ṇ
    
    inp = inp.replace(/\\u0074\\u0068/g, "\\u0925\\u094d");//th
    inp = inp.replace(/\\u0074/g, "\\u0924\\u094d");//t
    inp = inp.replace(/\\u0064\\u0068/g, "\\u0927\\u094d");//dh
    inp = inp.replace(/\\u0064/g, "\\u0926\\u094d");//d
    inp = inp.replace(/\\u006e/g, "\\u0928\\u094d");//n
    
    inp = inp.replace(/\\u0070\\u0068/g, "\\u092b\\u094d");//ph
    inp = inp.replace(/\\u0070/g, "\\u092a\\u094d");//p
    inp = inp.replace(/\\u0062\\u0068/g, "\\u092d\\u094d");//bh
    inp = inp.replace(/\\u0062/g, "\\u092c\\u094d");//b
    inp = inp.replace(/\\u006d/g, "\\u092e\\u094d");//m
    
    inp = inp.replace(/\\u0079/g, "\\u092f\\u094d"); //y
    inp = inp.replace(/\\u0072/g, "\\u0930\\u094d"); //r
    inp = inp.replace(/\\u006c/g, "\\u0932\\u094d"); //l
    inp = inp.replace(/\\u0076/g, "\\u0935\\u094d"); //v
    
    inp = inp.replace(/\\u015b/g, "\\u0936\\u094d"); //ś
    inp = inp.replace(/\\u1e63/g, "\\u0937\\u094d"); //ṣ
    inp = inp.replace(/\\u0073/g, "\\u0938\\u094d"); //s
    inp = inp.replace(/\\u0068/g, "\\u0939\\u094d"); //h
    
    //stri_unescape_unicode(inp)
    
    //Remove 'a'
    inp = inp.replace(/\\u0061/g, ""); //
    
    //Punctuation
    inp = inp.replace(/\\u002c/g, "\u0964");//,  previously inp = inp.replace(/\\u002c/g, "\\u0020\\u0964");
    inp = inp.replace(/\\u002e/g, "\u0965");//.  previously inp = inp.replace(/\\u002e/g, "\\u0020\\u0965");
    
    //Svaras
    inp = inp.replace(/\\u030e/g, "\\u1cda"); //dīrga svarita
    inp = inp.replace(/\\u030d/g, "\\u0951"); //Svarita
    inp = inp.replace(/\\u0331/g, "\\u0952"); //anudātta
    
    //swap order of svara and visarga/anusvara
    //svarita
    inp = inp.replace(/\\u0951\\u0902/g, "\\u0902\\u0951");  //anusvara
    inp = inp.replace(/\\u0951\\u0903/g, "\\u0903\\u0951");  //visarga
    //anudatta
    inp = inp.replace(/\\u0952\\u0902/g, "\\u0902\\u0952");  //anusvara
    inp = inp.replace(/\\u0952\\u0903/g, "\\u0903\\u0952");  //visarga
    //dirga svarita
    inp = inp.replace(/\\u1cda\\u0902/g, "\\u0902\\u1cda");  //anusvara
    inp = inp.replace(/\\u1cda\\u0903/g, "\\u0903\\u1cda");  //visarga
    
    //candrabindu
    inp = inp.replace(/\\uf141\\uf141/g, "\\u0901"); //candrabindu on top/in middle of word
    inp = inp.replace(/\\uf141/g, "\\u0901"); //candrabindu on top/in middle of word
    //inp = inp.replace(/\\uf141/g, "\\ua8f3"); //candrabindu at end of word
    
    //avagraha
    inp = inp.replace(/\\u02bc/g, "\\u093d"); //styled apostrophe
    inp = inp.replace(/\\u2019/g, "\\u093d"); //styled apostrophe
    inp = inp.replace(/\\u0027/g, "\\u093d"); //unstyled apostrophe
    
    //Numerals
    inp = inp.replace(/\\u0030/g, "\\u0966");
    inp = inp.replace(/\\u0031/g, "\\u0967");
    inp = inp.replace(/\\u0032/g, "\\u0968");
    inp = inp.replace(/\\u0033/g, "\\u0969");
    inp = inp.replace(/\\u0034/g, "\\u096a");
    inp = inp.replace(/\\u0035/g, "\\u096b");
    inp = inp.replace(/\\u0036/g, "\\u096c");
    inp = inp.replace(/\\u0037/g, "\\u096d");
    inp = inp.replace(/\\u0038/g, "\\u096e");
    inp = inp.replace(/\\u0039/g, "\\u096f");

    
		//print output
	document.getElementById("devout").setAttribute("lang", "sa");
    document.getElementById("devout").innerHTML = fromUni(inp);
             
}



//note to self: replace all capital letters with lower case;

//console.log(toUni("abc"));
//console.log(fromUni("\\u0020\\u0061"));


function toDevanagariUpdate() {
    "use strict";
    /*jslint plusplus: true */

		//get input
    var inp = document.getElementById("romin").value;
    
    inp = inp + " ";
        //output
    document.getElementById("devout").innerHTML = fromUni(inp);
}
