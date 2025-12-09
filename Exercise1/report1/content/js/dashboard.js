/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 70.26171637248935, "KoPercent": 29.73828362751065};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.4198081264108352, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.8863636363636364, 500, 1500, "https://sampleapp.tricentis.com/101-19"], "isController": false}, {"data": [0.15454545454545454, 500, 1500, "https://sampleapp.tricentis.com/101-12"], "isController": false}, {"data": [0.5363636363636364, 500, 1500, "https://sampleapp.tricentis.com/101-11"], "isController": false}, {"data": [0.3181818181818182, 500, 1500, "https://sampleapp.tricentis.com/101-14"], "isController": false}, {"data": [0.0, 500, 1500, "Response Time Test"], "isController": true}, {"data": [0.5954545454545455, 500, 1500, "https://sampleapp.tricentis.com/101-13"], "isController": false}, {"data": [0.4909090909090909, 500, 1500, "https://sampleapp.tricentis.com/101-16"], "isController": false}, {"data": [0.41818181818181815, 500, 1500, "https://sampleapp.tricentis.com/101-15"], "isController": false}, {"data": [0.8863636363636364, 500, 1500, "https://sampleapp.tricentis.com/101-18"], "isController": false}, {"data": [0.41818181818181815, 500, 1500, "https://sampleapp.tricentis.com/101-17"], "isController": false}, {"data": [0.8625, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-20"], "isController": false}, {"data": [0.0, 500, 1500, "https://sampleapp.tricentis.com/101/app.php"], "isController": false}, {"data": [0.88125, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-21"], "isController": false}, {"data": [0.90625, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-24"], "isController": false}, {"data": [0.91875, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-25"], "isController": false}, {"data": [0.85625, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-22"], "isController": false}, {"data": [0.8863636363636364, 500, 1500, "https://sampleapp.tricentis.com/101-20"], "isController": false}, {"data": [0.86875, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-23"], "isController": false}, {"data": [0.45, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-10"], "isController": false}, {"data": [0.75, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-13"], "isController": false}, {"data": [0.81875, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-14"], "isController": false}, {"data": [0.5363636363636364, 500, 1500, "https://sampleapp.tricentis.com/101-10"], "isController": false}, {"data": [0.53125, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-11"], "isController": false}, {"data": [0.08125, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-12"], "isController": false}, {"data": [0.85, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-17"], "isController": false}, {"data": [0.84375, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-18"], "isController": false}, {"data": [0.53125, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-15"], "isController": false}, {"data": [0.8375, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-16"], "isController": false}, {"data": [0.925, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-19"], "isController": false}, {"data": [0.4909090909090909, 500, 1500, "https://sampleapp.tricentis.com/101-8"], "isController": false}, {"data": [0.4863636363636364, 500, 1500, "https://sampleapp.tricentis.com/101-9"], "isController": false}, {"data": [0.0, 500, 1500, "Scalability Test"], "isController": true}, {"data": [0.8125, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-2"], "isController": false}, {"data": [0.75625, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-3"], "isController": false}, {"data": [0.41875, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-0"], "isController": false}, {"data": [0.85, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-1"], "isController": false}, {"data": [0.46783216783216786, 500, 1500, "https://sampleapp.tricentis.com/101-0"], "isController": false}, {"data": [0.9902097902097902, 500, 1500, "https://sampleapp.tricentis.com/101-1"], "isController": false}, {"data": [0.14685314685314685, 500, 1500, "https://sampleapp.tricentis.com/101-2"], "isController": false}, {"data": [0.7863636363636364, 500, 1500, "https://sampleapp.tricentis.com/101-3"], "isController": false}, {"data": [0.5636363636363636, 500, 1500, "https://sampleapp.tricentis.com/101-4"], "isController": false}, {"data": [0.55, 500, 1500, "https://sampleapp.tricentis.com/101-5"], "isController": false}, {"data": [0.4590909090909091, 500, 1500, "https://sampleapp.tricentis.com/101-6"], "isController": false}, {"data": [0.4772727272727273, 500, 1500, "https://sampleapp.tricentis.com/101-7"], "isController": false}, {"data": [0.0544, 500, 1500, "https://sampleapp.tricentis.com/101/tcpdf/pdfs/quote.php"], "isController": false}, {"data": [0.6125, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-6"], "isController": false}, {"data": [0.4125, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-7"], "isController": false}, {"data": [0.725, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-4"], "isController": false}, {"data": [0.0, 500, 1500, "https://sampleapp.tricentis.com/101"], "isController": false}, {"data": [0.6625, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-5"], "isController": false}, {"data": [0.44375, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-8"], "isController": false}, {"data": [0.45, 500, 1500, "https://sampleapp.tricentis.com/101/app.php-9"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 8215, 2443, 29.73828362751065, 1817.971880706023, 45, 19625, 976.0, 4307.0, 4446.599999999999, 6817.360000000019, 34.92178200986227, 1213.9885437810851, 25.030952431559257], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["https://sampleapp.tricentis.com/101-19", 110, 0, 0.0, 447.29999999999995, 213, 2898, 232.5, 1122.8000000000002, 1426.7499999999989, 2893.82, 1.9338279244752294, 6.4058049998241975, 1.0046840388875216], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-12", 110, 3, 2.727272727272727, 1931.1181818181815, 216, 16743, 1548.5, 3063.2000000000003, 4798.099999999997, 16106.540000000005, 1.9384284631786701, 398.6238569054311, 0.9722430260630518], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-11", 110, 2, 1.8181818181818181, 911.8363636363637, 219, 3647, 888.0, 1181.3, 1663.349999999998, 3621.81, 1.9508388607101053, 3.415803845369418, 0.9988350388394281], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-14", 110, 3, 2.727272727272727, 1519.2454545454545, 262, 15817, 970.5, 2106.2000000000003, 3274.54999999999, 15165.910000000003, 1.9299938591104482, 218.89634301802792, 0.9716792591455391], "isController": false}, {"data": ["Response Time Test", 10, 5, 50.0, 12772.0, 9219, 25744, 10781.5, 24823.700000000004, 25744.0, 25744.0, 0.38087983241287376, 537.3262607717578, 9.878884676728243], "isController": true}, {"data": ["https://sampleapp.tricentis.com/101-13", 110, 0, 0.0, 1032.3454545454545, 217, 6258, 1100.0, 1468.2000000000005, 1738.4999999999982, 6025.460000000001, 1.9543395220751534, 52.59921604335081, 1.0134319201385804], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-16", 110, 0, 0.0, 1001.5181818181817, 225, 8960, 670.0, 1583.0, 2295.0499999999975, 8498.330000000002, 1.9044651050052808, 181.89129616163714, 0.9950086241970948], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-15", 110, 4, 3.6363636363636362, 1901.272727272728, 422, 16595, 1325.5, 2824.200000000001, 8915.89999999993, 16340.130000000001, 1.8300697090189162, 172.03077688538772, 0.911038075848071], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-18", 110, 0, 0.0, 439.32727272727266, 212, 3476, 236.0, 896.8, 1267.3499999999976, 3400.5400000000004, 1.9251636389093074, 2.654620173964787, 0.9851423308481221], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-17", 110, 2, 1.8181818181818181, 1549.0090909090902, 337, 13846, 1104.5, 2582.9000000000015, 3790.149999999994, 13626.77, 1.8939720036502006, 431.8108538047315, 0.989694532447184], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-20", 80, 1, 1.25, 429.1124999999999, 118, 2345, 240.0, 939.1000000000001, 1433.2000000000003, 2345.0, 1.5724506643604057, 4.242065727209293, 0.8158239518633541], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php", 665, 604, 90.82706766917293, 3978.066165413533, 2811, 19625, 3662.0, 4327.0, 5238.0999999999985, 12275.540000000005, 2.9486753131581867, 191.9481019981155, 5.00129039186343], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-21", 80, 0, 0.0, 410.62499999999994, 215, 1380, 254.0, 925.6000000000001, 1123.1500000000005, 1380.0, 1.6099170892699026, 8.092034432101746, 0.834830053127264], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-24", 80, 0, 0.0, 410.88750000000005, 213, 4674, 236.0, 838.7000000000011, 1510.9500000000019, 4674.0, 1.610792308466727, 0.2968325279371791, 0.9610877252592369], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-25", 80, 0, 0.0, 372.3250000000001, 213, 2782, 240.0, 884.0, 898.65, 2782.0, 1.5984335351355672, 2.494430458151012, 0.8429239345441467], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-22", 80, 0, 0.0, 493.2375000000001, 213, 1774, 328.5, 1141.8000000000002, 1235.1000000000001, 1774.0, 1.6135213085657811, 27.15096256630564, 0.8461532643552974], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-20", 110, 0, 0.0, 411.8181818181819, 212, 2784, 233.0, 904.4000000000001, 1326.4999999999995, 2773.2200000000003, 1.934099940218729, 0.9972702816752822, 1.0048253595667616], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-23", 80, 1, 1.25, 414.6000000000001, 154, 3034, 240.0, 901.8000000000001, 1145.1000000000004, 3034.0, 1.6187123143539313, 0.4745087587511635, 0.9537005597203675], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-10", 80, 3, 3.75, 1165.0374999999995, 222, 4851, 903.0, 1832.4000000000008, 3134.550000000001, 4851.0, 1.607620119365794, 0.6909901369993771, 0.9109781928842715], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-13", 80, 1, 1.25, 574.0124999999999, 213, 3442, 265.5, 1077.8, 1570.3500000000001, 3442.0, 1.6192693047262423, 7.824261050247951, 0.8338683458152009], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-14", 80, 0, 0.0, 494.27500000000003, 214, 1512, 259.0, 1000.8000000000003, 1388.8500000000001, 1512.0, 1.615606761314296, 0.33258779812993516, 0.9513383661166871], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-10", 110, 1, 0.9090909090909091, 933.6272727272723, 214, 3640, 895.0, 1190.5, 1882.0499999999993, 3633.4, 1.9487306677059897, 2.690992213935196, 1.0051083593902244], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-11", 80, 0, 0.0, 981.9749999999999, 213, 3466, 889.5, 1433.1000000000006, 1910.45, 3466.0, 1.600448125475133, 4.0987257682151, 0.9626523551594447], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-12", 80, 3, 3.75, 2347.0375000000004, 637, 17863, 1772.5, 3180.7000000000025, 4293.850000000002, 17863.0, 1.5445506323004152, 331.65682091056084, 0.781061456221643], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-17", 80, 0, 0.0, 497.67500000000007, 214, 2880, 256.5, 1121.9, 1293.85, 2880.0, 1.6210411136552452, 1.33450943243298, 0.858011995704241], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-18", 80, 2, 2.5, 482.94999999999993, 213, 3001, 248.0, 1009.1000000000001, 1359.8500000000001, 3001.0, 1.6212382206910527, 0.9069592917215523, 0.8382070751849225], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-15", 80, 2, 2.5, 1188.9624999999996, 296, 11037, 671.0, 1779.9000000000015, 2909.8500000000013, 11037.0, 1.3713658804168953, 119.11173123157228, 0.7064074392313494], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-16", 80, 2, 2.5, 500.67499999999984, 45, 4407, 250.5, 1060.1000000000001, 1411.3500000000006, 4407.0, 1.615704649190128, 3.628156304277578, 0.8368845175101991], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-19", 80, 0, 0.0, 351.9000000000001, 214, 3068, 234.0, 734.6000000000006, 860.1, 3068.0, 1.6195971252151027, 18.963837432938554, 0.8588293349529305], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-8", 110, 0, 0.0, 959.0000000000001, 434, 1850, 893.5, 1381.3, 1571.1499999999996, 1833.94, 2.0642546164239604, 3.523747138192464, 1.0684130338913076], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-9", 110, 4, 3.6363636363636362, 953.8545454545456, 219, 3030, 889.0, 1100.4000000000003, 1903.6499999999996, 3026.92, 2.0314693063455715, 3.1386777905001106, 1.0151214610881287], "isController": false}, {"data": ["Scalability Test", 635, 597, 94.01574803149606, 12059.140157480315, 7819, 27638, 11712.0, 12942.0, 14841.999999999996, 22887.03999999999, 2.8173763349261494, 501.5466193286436, 10.87288717572442], "isController": true}, {"data": ["https://sampleapp.tricentis.com/101/app.php-2", 80, 1, 1.25, 501.0375, 214, 3003, 252.5, 921.0, 1168.3500000000006, 3003.0, 1.6298258123663032, 1.4448190957013345, 0.9884997007741673], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-3", 80, 2, 2.5, 620.6125, 214, 3725, 307.5, 1298.7, 1654.8500000000001, 3725.0, 1.6224876792341858, 0.6605220227351086, 0.9530926770032652], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-0", 80, 0, 0.0, 1531.775, 633, 11825, 844.5, 2351.9000000000005, 6499.100000000001, 11825.0, 1.6360587345085689, 103.8193503568653, 0.8228225080780399], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-1", 80, 0, 0.0, 457.82499999999993, 212, 2709, 238.5, 909.0, 1339.1500000000003, 2709.0, 1.626743665866851, 0.33408612590995973, 0.9578962518809224], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-0", 715, 0, 0.0, 1062.7104895104894, 847, 6850, 928.0, 1380.9999999999995, 1669.3999999999978, 2612.6800000000007, 3.0844758116701034, 1.1416175123271184, 1.5271769887858813], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-1", 715, 0, 0.0, 447.4993006993004, 416, 1756, 438.0, 444.4, 448.0, 1067.640000000003, 3.096243369059218, 1.3062276713218577, 1.5360269838692215], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-2", 715, 605, 84.61538461538461, 2585.9216783216784, 216, 3005, 3001.0, 3002.0, 3002.0, 3003.0, 3.062610029084087, 16.055144114006193, 0.23374487601783595], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-3", 110, 0, 0.0, 538.0000000000001, 212, 2427, 255.5, 916.4000000000001, 1044.0999999999985, 2309.7400000000007, 2.1071989578943335, 2.8644735833876096, 1.078293216734991], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-4", 110, 0, 0.0, 1032.7909090909086, 215, 5728, 1102.0, 1234.7, 1797.2999999999993, 5401.190000000002, 2.057690149276067, 55.565671882599425, 1.1031952069849227], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-5", 110, 1, 0.9090909090909091, 916.0545454545454, 214, 5162, 888.5, 1164.2000000000005, 1572.0499999999984, 5012.840000000001, 1.9282684149633629, 22.794532729069523, 1.0001522893805], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-6", 110, 0, 0.0, 1377.2363636363634, 444, 5538, 1327.0, 1528.9000000000003, 1792.5999999999988, 5181.160000000002, 2.0435461098313144, 91.8637837185108, 1.059690414375418], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-7", 110, 0, 0.0, 1003.9181818181816, 452, 3442, 894.0, 1206.5000000000002, 1907.1499999999985, 3412.08, 1.998074582674877, 10.579648815686703, 1.0205009831435163], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/tcpdf/pdfs/quote.php", 625, 564, 90.24, 3408.876799999999, 359, 8839, 3661.0, 3676.4, 3954.4999999999995, 4839.68, 2.8254845140844753, 8.166016675727054, 0.3123926315884648], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-6", 80, 1, 1.25, 967.7000000000002, 427, 5258, 638.5, 1793.300000000001, 2603.8000000000006, 5258.0, 1.603045786995291, 35.80594144499549, 0.8255137886985272], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-7", 80, 3, 3.75, 1415.2499999999998, 425, 6973, 1123.5, 1945.3000000000004, 3676.500000000002, 6973.0, 1.5841897859363552, 49.78761182152122, 0.7832379725341095], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-4", 80, 1, 1.25, 655.5374999999998, 215, 4080, 415.5, 1137.5000000000005, 1734.3500000000004, 4080.0, 1.6236402013313849, 5.663039796943497, 0.8314219092486606], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101", 720, 625, 86.80555555555556, 4872.618055555546, 3001, 19609, 4392.0, 5426.599999999999, 6487.999999999998, 15876.62999999999, 3.0607039619112397, 423.1258917089993, 7.573855756355211], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-5", 80, 0, 0.0, 886.7999999999997, 427, 3020, 594.0, 1492.1000000000001, 1854.3000000000004, 3020.0, 1.6027567415955444, 30.216034078615216, 0.8436385583203109], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-8", 80, 1, 1.25, 1080.6875, 215, 3499, 900.0, 1589.2, 2031.6000000000006, 3499.0, 1.5995841081318856, 2.137002972977026, 0.9423916969088038], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-9", 80, 1, 1.25, 1356.7124999999994, 281, 6374, 1118.0, 1796.8000000000004, 3688.3500000000013, 6374.0, 1.6011848768088386, 38.28248919825671, 0.8230113721654024], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Connect timed out", 6, 0.24559967253376996, 0.07303712720632989], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 21, 0.8595988538681948, 0.2556299452221546], "isController": false}, {"data": ["Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Read timed out", 8, 0.3274662300450266, 0.09738283627510651], "isController": false}, {"data": ["Assertion failed", 34, 1.3917314776913632, 0.4138770541692027], "isController": false}, {"data": ["Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 2374, 97.17560376586165, 28.89835666463786], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 8215, 2443, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 2374, "Assertion failed", 34, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 21, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Read timed out", 8, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Connect timed out", 6], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-12", 110, 3, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 2, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-11", 110, 2, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-14", 110, 3, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Read timed out", 1, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-15", 110, 4, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 3, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-17", 110, 2, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 2, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-20", 80, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php", 665, 604, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 582, "Assertion failed", 19, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Read timed out", 2, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Connect timed out", 1, "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-23", 80, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-10", 80, 3, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Read timed out", 1, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-13", 80, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-10", 110, 1, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-12", 80, 3, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 3, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-18", 80, 2, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-15", 80, 2, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-16", 80, 2, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 2, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-9", 110, 4, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Connect timed out", 2, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 2, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-2", 80, 1, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-3", 80, 2, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Read timed out", 1, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-2", 715, 605, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 605, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101-5", 110, 1, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/tcpdf/pdfs/quote.php", 625, 564, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 563, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Connect timed out", 1, "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-6", 80, 1, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-7", 80, 3, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 2, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Connect timed out", 1, "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-4", 80, 1, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101", 720, 625, "Non HTTP response code: java.net.SocketTimeoutException/Non HTTP response message: Read timed out", 606, "Assertion failed", 15, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Read timed out", 3, "Non HTTP response code: org.apache.http.conn.ConnectTimeoutException/Non HTTP response message: Connect to sampleapp.tricentis.com:443 [sampleapp.tricentis.com/172.214.27.34] failed: Connect timed out", 1, "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-8", 80, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["https://sampleapp.tricentis.com/101/app.php-9", 80, 1, "Non HTTP response code: java.net.SocketException/Non HTTP response message: Socket closed", 1, "", "", "", "", "", "", "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
