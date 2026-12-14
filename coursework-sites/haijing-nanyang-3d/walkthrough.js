(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const canvas = byId('view');
  const status = byId('status');
  const map = byId('mapView').getContext('2d');
  const {levelHeights,streetWidth,balconyBounds,stairways,storefrontRuns,
    groundBounds,storefrontOffsets,walkExtent,storefrontModules,batches,streetLamps,planters,entrances=[]} = {"levelHeights":[0.143,4.54,7.94],"streetWidth":14,"balconyBounds":{"inner":-1.55,"outer":-0.15,"rail":0.07},"stairways":[{"key":"north-east-stair","name":"北101 众客优品旁","side":"north","x":-57.725,"width":5.45,"direction":-1,"finish":"gray","flights":[{"x0":-56.35,"x1":-59.09,"z0":-2.79,"z1":-1.57,"y0":0.143,"y1":2.3415,"steps":13},{"x0":-59.09,"x1":-56.35,"z0":-4.09,"z1":-2.87,"y0":2.3415,"y1":4.54,"steps":13},{"x0":-56.35,"x1":-59.09,"z0":-2.79,"z1":-1.57,"y0":4.54,"y1":6.24,"steps":10},{"x0":-59.09,"x1":-56.35,"z0":-4.09,"z1":-2.87,"y0":6.24,"y1":7.94,"steps":10}],"landings":[{"x0":-55.26,"x1":-56.35,"z0":-4.09,"z1":-0.15,"height":0.143,"level":0},{"x0":-55.26,"x1":-56.35,"z0":-4.09,"z1":-0.15,"height":4.54,"level":1},{"x0":-55.26,"x1":-56.35,"z0":-4.09,"z1":-0.15,"height":7.94,"level":2},{"x0":-59.09,"x1":-60.21,"z0":-4.09,"z1":-1.57,"height":2.3415},{"x0":-59.09,"x1":-60.21,"z0":-4.09,"z1":-1.57,"height":6.24}],"entryX":-55.805},{"key":"north-west-stair","name":"北118 霸王炒饭旁","side":"north","x":25.065000000000005,"width":5.45,"direction":1,"finish":"sand","flights":[{"x0":23.690000000000005,"x1":26.430000000000003,"z0":-2.79,"z1":-1.57,"y0":0.143,"y1":2.3415,"steps":13},{"x0":26.430000000000003,"x1":23.690000000000005,"z0":-4.09,"z1":-2.87,"y0":2.3415,"y1":4.54,"steps":13},{"x0":23.690000000000005,"x1":26.430000000000003,"z0":-2.79,"z1":-1.57,"y0":4.54,"y1":6.24,"steps":10},{"x0":26.430000000000003,"x1":23.690000000000005,"z0":-4.09,"z1":-2.87,"y0":6.24,"y1":7.94,"steps":10}],"landings":[{"x0":22.600000000000005,"x1":23.690000000000005,"z0":-4.09,"z1":-0.15,"height":0.143,"level":0},{"x0":22.600000000000005,"x1":23.690000000000005,"z0":-4.09,"z1":-0.15,"height":4.54,"level":1},{"x0":22.600000000000005,"x1":23.690000000000005,"z0":-4.09,"z1":-0.15,"height":7.94,"level":2},{"x0":26.430000000000003,"x1":27.550000000000004,"z0":-4.09,"z1":-1.57,"height":2.3415},{"x0":26.430000000000003,"x1":27.550000000000004,"z0":-4.09,"z1":-1.57,"height":6.24}],"entryX":23.145000000000003},{"key":"south-mid-stair","name":"南109 顺丰快递旁","side":"south","x":-8.113181818181816,"width":5.45,"direction":-1,"finish":"gray","flights":[{"x0":-6.7381818181818165,"x1":-9.478181818181817,"z0":-2.79,"z1":-1.57,"y0":0.143,"y1":2.3415,"steps":13},{"x0":-9.478181818181817,"x1":-6.7381818181818165,"z0":-4.09,"z1":-2.87,"y0":2.3415,"y1":4.54,"steps":13},{"x0":-6.7381818181818165,"x1":-9.478181818181817,"z0":-2.79,"z1":-1.57,"y0":4.54,"y1":6.24,"steps":10},{"x0":-9.478181818181817,"x1":-6.7381818181818165,"z0":-4.09,"z1":-2.87,"y0":6.24,"y1":7.94,"steps":10}],"landings":[{"x0":-5.648181818181817,"x1":-6.7381818181818165,"z0":-4.09,"z1":-0.15,"height":0.143,"level":0},{"x0":-5.648181818181817,"x1":-6.7381818181818165,"z0":-4.09,"z1":-0.15,"height":4.54,"level":1},{"x0":-5.648181818181817,"x1":-6.7381818181818165,"z0":-4.09,"z1":-0.15,"height":7.94,"level":2},{"x0":-9.478181818181817,"x1":-10.598181818181818,"z0":-4.09,"z1":-1.57,"height":2.3415},{"x0":-9.478181818181817,"x1":-10.598181818181818,"z0":-4.09,"z1":-1.57,"height":6.24}],"entryX":-6.193181818181817},{"key":"south-west-stair","name":"南122 空铺旁","side":"south","x":57.72500000000001,"width":5.45,"direction":1,"finish":"open","flights":[{"x0":56.35000000000001,"x1":59.09000000000001,"z0":-2.79,"z1":-1.57,"y0":0.143,"y1":2.3415,"steps":13},{"x0":59.09000000000001,"x1":56.35000000000001,"z0":-4.09,"z1":-2.87,"y0":2.3415,"y1":4.54,"steps":13},{"x0":56.35000000000001,"x1":59.09000000000001,"z0":-2.79,"z1":-1.57,"y0":4.54,"y1":6.24,"steps":10},{"x0":59.09000000000001,"x1":56.35000000000001,"z0":-4.09,"z1":-2.87,"y0":6.24,"y1":7.94,"steps":10}],"landings":[{"x0":55.260000000000005,"x1":56.35000000000001,"z0":-4.09,"z1":-0.15,"height":0.143,"level":0},{"x0":55.260000000000005,"x1":56.35000000000001,"z0":-4.09,"z1":-0.15,"height":4.54,"level":1},{"x0":55.260000000000005,"x1":56.35000000000001,"z0":-4.09,"z1":-0.15,"height":7.94,"level":2},{"x0":59.09000000000001,"x1":60.21000000000001,"z0":-4.09,"z1":-1.57,"height":2.3415},{"x0":59.09000000000001,"x1":60.21000000000001,"z0":-4.09,"z1":-1.57,"height":6.24}],"entryX":55.80500000000001}],"entrances":[{"id":"south-vehicle","name":"南端车行口（众客优品旁）","axis":"x","x":-62.9,"approachX":-57.4,"approachZ":9.3,"portalEnd":-64,"roads":[{"minX":-72.5,"maxX":-58,"minZ":2.8,"maxZ":12.4}],"barrier":{"x":-62.9,"minZ":2.8,"maxZ":7.1}},{"id":"north-passage","name":"北侧两段通道","side":"north","x":38.230000000000004,"width":3.05,"inner":-24.8,"outer":0.76,"portalEnd":-11.2,"seam":-5.65,"roads":[{"minX":36.705000000000005,"maxX":39.755,"minZ":-5.79,"maxZ":0.76},{"minX":36.705000000000005,"maxX":39.755,"minZ":-11.629999999999999,"maxZ":-5.53},{"minX":36.345000000000006,"maxX":40.185,"minZ":-12.02,"maxZ":-11.059999999999999},{"minX":22.450000000000003,"maxX":55.330000000000005,"minZ":-16.82,"maxZ":-11.34},{"minX":41.38,"maxX":44.730000000000004,"minZ":-24.8,"maxZ":-16.5}],"northStreet":{"facade":-17.32,"sideLane":{"minX":41.38,"maxX":44.730000000000004,"minZ":-24.8,"maxZ":-16.5},"crossLane":{"minX":22.450000000000003,"maxX":55.330000000000005,"minZ":-16.82,"maxZ":-11.34},"blocks":[{"minX":22.280000000000005,"maxX":41.18000000000001,"bays":5,"depth":7.7,"observedPortal":true},{"minX":44.970000000000006,"maxX":55.730000000000004,"bays":3,"depth":6.45}]},"outerPlace":"北侧南洋小街","viewDepth":4.55},{"id":"south-passage","name":"南栋穿楼通道","side":"south","x":43.59318181818182,"width":3.55,"inner":-17.86,"outer":0.76,"portalEnd":-11.2,"roads":[{"minX":41.81818181818182,"maxX":45.36818181818182,"minZ":-11.69,"maxZ":0.76},{"minX":40.76318181818182,"maxX":46.42318181818182,"minZ":-17.86,"maxZ":-11.41}],"viewDepth":4.55}],"groundBounds":{"minZ":-2.45,"maxZ":16.45},"storefrontOffsets":[-2.24,-1.68,-1.68],"walkExtent":{"start":-61.5,"end":61.45},"storefrontModules":{"north":[{"key":"north-east-stair","name":"北101 众客优品旁","direction":-1,"finish":"gray","type":"stair","width":5.45,"index":-1,"x":-57.725},{"door":101,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":0,"x":-53.2425},{"door":102,"type":"shop","width":4.33,"measuredFrontage":false,"index":1,"x":-49.32},{"door":103,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":2,"x":-45.3975},{"door":104,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":3,"x":-41.8825},{"door":105,"type":"shop","width":5.13,"measuredFrontage":false,"index":4,"x":-37.56},{"door":106,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":5,"x":-33.2375},{"door":107,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":6,"x":-29.722499999999997},{"door":108,"type":"shop","width":4.33,"measuredFrontage":false,"index":7,"x":-25.799999999999997},{"door":109,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":8,"x":-21.877499999999998},{"door":110,"type":"shop","width":5.43,"measuredFrontage":false,"index":9,"x":-17.404999999999998},{"door":111,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":10,"x":-12.932499999999997},{"door":112,"type":"shop","width":5,"measuredFrontage":true,"index":11,"x":-8.674999999999997},{"door":113,"type":"shop","width":5,"measuredFrontage":true,"index":12,"x":-3.674999999999997},{"door":114,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":13,"x":0.5825000000000031},{"door":115,"type":"shop","width":5,"measuredFrontage":true,"index":14,"x":4.840000000000003},{"door":116,"type":"shop","width":5,"measuredFrontage":true,"index":15,"x":9.840000000000003},{"door":117,"type":"shop","width":5,"measuredFrontage":true,"index":16,"x":14.840000000000003},{"door":118,"type":"shop","width":5,"measuredFrontage":true,"index":17,"x":19.840000000000003},{"key":"north-west-stair","name":"北118 霸王炒饭旁","direction":1,"finish":"sand","type":"stair","width":5.45,"index":17,"x":25.065000000000005},{"door":119,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":18,"x":29.547500000000003},{"door":120,"type":"shop","width":5,"measuredFrontage":true,"index":19,"x":33.80500000000001},{"key":"north-passage","name":"北侧两段通道","type":"passage","width":3.85,"index":19,"x":38.230000000000004},{"door":121,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":20,"x":41.91250000000001},{"door":122,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":21,"x":45.42750000000001},{"door":123,"type":"shop","width":5,"measuredFrontage":true,"index":22,"x":49.68500000000001},{"door":124,"type":"shop","width":3.5150000000000006,"measuredFrontage":false,"index":23,"x":53.94250000000001}],"south":[{"door":101,"type":"shop","width":6,"measuredFrontage":true,"index":0,"x":-50.5},{"door":102,"type":"shop","width":6,"measuredFrontage":true,"index":1,"x":-44.5},{"door":103,"type":"shop","width":3.077272727272728,"measuredFrontage":false,"index":2,"x":-39.961363636363636},{"door":104,"type":"shop","width":3.43,"measuredFrontage":false,"index":3,"x":-36.70772727272727},{"door":105,"type":"shop","width":6,"measuredFrontage":true,"index":4,"x":-31.992727272727272},{"door":106,"type":"shop","width":6,"measuredFrontage":true,"index":5,"x":-25.992727272727272},{"door":107,"type":"shop","width":3.077272727272728,"measuredFrontage":false,"index":6,"x":-21.454090909090908},{"door":108,"type":"shop","width":3.077272727272728,"measuredFrontage":false,"index":7,"x":-18.37681818181818},{"door":109,"type":"shop","width":6,"measuredFrontage":true,"index":8,"x":-13.838181818181816},{"key":"south-mid-stair","name":"南109 顺丰快递旁","direction":-1,"finish":"gray","type":"stair","width":5.45,"index":8,"x":-8.113181818181816},{"door":110,"type":"shop","width":4.33,"measuredFrontage":false,"index":9,"x":-3.223181818181816},{"door":111,"type":"shop","width":6,"measuredFrontage":true,"index":10,"x":1.941818181818184},{"key":"south-restroom","name":"公共厕所","type":"utility","width":2.5,"index":10,"x":6.191818181818184},{"key":"south-pea-noodles","name":"大碗豌杂面","type":"shop","width":3.4,"index":10,"x":9.141818181818184},{"key":"south-equipment","name":"设备间","type":"utility","width":2.2,"index":10,"x":11.941818181818183},{"door":112,"type":"shop","width":3.077272727272728,"measuredFrontage":false,"index":11,"x":14.580454545454547},{"door":113,"type":"shop","width":3.077272727272728,"measuredFrontage":false,"index":12,"x":17.657727272727275},{"door":114,"type":"shop","width":3.077272727272728,"measuredFrontage":false,"index":13,"x":20.735000000000003},{"door":115,"type":"shop","width":3.077272727272728,"measuredFrontage":false,"index":14,"x":23.81227272727273},{"door":116,"type":"shop","width":4.33,"measuredFrontage":false,"index":15,"x":27.515909090909094},{"door":117,"type":"shop","width":4.33,"measuredFrontage":false,"index":16,"x":31.845909090909096},{"door":118,"type":"shop","width":4.33,"measuredFrontage":false,"index":17,"x":36.175909090909094},{"door":119,"type":"shop","width":3.077272727272728,"measuredFrontage":false,"index":18,"x":39.87954545454546},{"key":"south-passage","name":"南栋穿楼通道","type":"passage","width":4.35,"index":18,"x":43.59318181818182},{"door":120,"type":"shop","width":3.077272727272728,"measuredFrontage":false,"index":19,"x":47.30681818181819},{"door":121,"type":"shop","width":3.077272727272728,"measuredFrontage":false,"index":20,"x":50.384090909090915},{"door":122,"type":"shop","width":3.077272727272728,"measuredFrontage":false,"index":21,"x":53.46136363636364},{"key":"south-west-stair","name":"南122 空铺旁","direction":1,"finish":"open","type":"stair","width":5.45,"index":21,"x":57.72500000000001}]},"storefrontRuns":{"north":{"start":-60.45,"end":55.7,"count":24},"south":{"start":-53.5,"end":60.45,"count":22}},"batches":[{"center":[-59.83,2.96,14],"half":[12.69,3.08,11.22],"glass":false,"first":0,"count":31176},{"center":[-51.08,2.19,19.57],"half":[3.98,2.28,5.79],"glass":false,"first":31176,"count":4200},{"center":[-53.83,8.08,19.43],"half":[6.7,3.79,5.79],"glass":false,"first":35376,"count":52416},{"center":[-51.08,8.14,19.62],"half":[3.94,3.72,5.76],"glass":false,"first":87792,"count":312},{"center":[-53.8,5.54,19.57],"half":[6.68,5.66,5.64],"glass":false,"first":88104,"count":24276},{"center":[-43.24,2.19,19.57],"half":[8.31,2.28,5.79],"glass":false,"first":112380,"count":4506},{"center":[-43.24,2.25,16.56],"half":[8.26,2.34,8.66],"glass":false,"first":116886,"count":13116},{"center":[-43.24,8.14,19.62],"half":[8.26,3.72,5.76],"glass":false,"first":130002,"count":558},{"center":[-43.24,8.31,19.17],"half":[8.26,3.92,6.05],"glass":false,"first":130560,"count":12480},{"center":[-43.23,2.24,19.34],"half":[8.27,2.2,5.87],"glass":false,"first":143040,"count":25578},{"center":[-34.05,2.19,19.57],"half":[6.14,2.28,5.79],"glass":false,"first":168618,"count":4794},{"center":[-34.49,2.25,16.56],"half":[6.54,2.34,8.66],"glass":false,"first":173412,"count":12156},{"center":[-34.05,8.14,19.62],"half":[6.1,3.72,5.76],"glass":false,"first":185568,"count":372},{"center":[-34.14,8.3,19.17],"half":[6.19,3.91,6.05],"glass":false,"first":185940,"count":11460},{"center":[-34.03,2.24,18.68],"half":[6.11,2.2,6.53],"glass":false,"first":197400,"count":27018},{"center":[-23.08,2.19,19.57],"half":[8.46,2.28,5.79],"glass":false,"first":224418,"count":4800},{"center":[-23.08,2.25,16.56],"half":[8.41,2.34,8.66],"glass":false,"first":229218,"count":20061},{"center":[-23.08,8.14,19.62],"half":[8.41,3.72,5.76],"glass":false,"first":249279,"count":558},{"center":[-23.08,8.31,18.38],"half":[8.41,3.92,6.85],"glass":false,"first":249837,"count":10836},{"center":[-23.07,2.24,18.68],"half":[8.42,2.2,6.53],"glass":false,"first":260673,"count":28716},{"center":[-13.15,2.19,19.57],"half":[7.03,2.28,5.79],"glass":false,"first":289389,"count":5610},{"center":[-13.66,2.25,16.56],"half":[7.51,2.34,8.66],"glass":false,"first":294999,"count":15543},{"center":[-13.15,8.14,19.62],"half":[6.99,3.72,5.76],"glass":false,"first":310542,"count":372},{"center":[-13.26,8.13,19.43],"half":[7.11,3.74,5.79],"glass":false,"first":310914,"count":8664},{"center":[-13.14,2.24,18.68],"half":[7,2.2,6.53],"glass":false,"first":319578,"count":26430},{"center":[-4.42,2.19,19.57],"half":[6.82,2.28,5.79],"glass":false,"first":346008,"count":3516},{"center":[-4.42,2.25,16.56],"half":[6.77,2.34,8.66],"glass":false,"first":349524,"count":17322},{"center":[-4.42,8.14,19.62],"half":[6.77,3.72,5.76],"glass":false,"first":366846,"count":372},{"center":[-4.42,8.31,18.38],"half":[6.77,3.92,6.85],"glass":false,"first":367218,"count":14136},{"center":[-4.41,2.24,18.68],"half":[6.78,2.2,6.53],"glass":false,"first":381354,"count":26880},{"center":[5.58,2.19,19.57],"half":[6.82,2.28,5.79],"glass":false,"first":408234,"count":3426},{"center":[5.58,2.25,16.56],"half":[6.77,2.34,8.66],"glass":false,"first":411660,"count":17502},{"center":[5.58,8.14,19.62],"half":[6.77,3.72,5.76],"glass":false,"first":429162,"count":372},{"center":[5.58,8.31,19.17],"half":[6.77,3.92,6.05],"glass":false,"first":429534,"count":11766},{"center":[5.59,2.24,18.68],"half":[6.78,2.2,6.53],"glass":false,"first":441300,"count":23328},{"center":[14.84,2.19,19.57],"half":[7.56,2.28,5.79],"glass":false,"first":464628,"count":3264},{"center":[14.84,2.25,16.56],"half":[7.52,2.34,8.66],"glass":false,"first":467892,"count":15096},{"center":[14.84,8.14,19.62],"half":[7.52,3.72,5.76],"glass":false,"first":482988,"count":372},{"center":[14.84,8.31,18.38],"half":[7.52,3.92,6.85],"glass":false,"first":483360,"count":8058},{"center":[14.85,2.24,18.68],"half":[7.53,2.2,6.53],"glass":false,"first":491418,"count":27198},{"center":[36.41,5.43,26.43],"half":[19.13,5.52,12.64],"glass":false,"first":518616,"count":7284},{"center":[24.32,3.07,16.56],"half":[7,3.19,8.66],"glass":false,"first":525900,"count":25632},{"center":[29.32,8.14,26.51],"half":[12,3.72,12.64],"glass":false,"first":551532,"count":3078},{"center":[24.32,8.26,19.17],"half":[7,3.96,6.05],"glass":false,"first":554610,"count":55680},{"center":[24.33,5.54,19.51],"half":[7.01,5.66,5.7],"glass":false,"first":610290,"count":31722},{"center":[34.45,2.19,22.58],"half":[6.72,2.28,8.79],"glass":false,"first":642012,"count":14148},{"center":[0,2.25,16.56],"half":[79.48,2.34,8.66],"glass":false,"first":656160,"count":19272},{"center":[34.32,8.14,22.61],"half":[6.55,3.72,8.75],"glass":false,"first":675432,"count":4248},{"center":[34.15,8.3,18.38],"half":[6.37,3.91,6.85],"glass":false,"first":679680,"count":9210},{"center":[33.97,2.24,18.69],"half":[6.2,2.2,6.54],"glass":false,"first":688890,"count":11646},{"center":[39.01,5.43,26.49],"half":[16.81,5.52,12.71],"glass":false,"first":700536,"count":12048},{"center":[44.25,2.25,16.56],"half":[7.96,2.34,8.66],"glass":false,"first":712584,"count":12768},{"center":[39.01,8.14,26.51],"half":[16.87,3.72,12.64],"glass":false,"first":725352,"count":3072},{"center":[44.25,8.31,19.17],"half":[7.96,3.92,6.05],"glass":false,"first":728424,"count":12534},{"center":[44.26,2.24,18.68],"half":[7.97,2.2,6.53],"glass":false,"first":740958,"count":21024},{"center":[39.03,5.33,25.8],"half":[16.79,5.42,12.02],"glass":false,"first":761982,"count":6402},{"center":[0.38,2.25,16.56],"half":[60.85,2.34,8.66],"glass":false,"first":768384,"count":8778},{"center":[50.35,8.14,25.88],"half":[5.53,3.72,12.02],"glass":false,"first":777162,"count":2490},{"center":[-2.38,8.13,19.43],"half":[58.1,3.74,5.79],"glass":false,"first":779652,"count":5388},{"center":[51.47,2.24,19.57],"half":[4.3,2.2,5.64],"glass":false,"first":785040,"count":14160},{"center":[-45.96,2.13,-1.36],"half":[7.56,2.23,9.87],"glass":false,"first":799200,"count":11724},{"center":[-6.02,2.24,0.6],"half":[66.5,2.33,11.83],"glass":false,"first":810924,"count":5757},{"center":[-50.5,2.09,-5.57],"half":[3.06,2.19,5.79],"glass":false,"first":816681,"count":3459},{"center":[-45.96,2.21,-6.29],"half":[7.6,2.31,6.51],"glass":false,"first":820140,"count":10815},{"center":[-45.96,8.21,-5.17],"half":[7.56,4.01,6.05],"glass":false,"first":830955,"count":1860},{"center":[0.84,6.92,-5.43],"half":[59.63,6.87,5.79],"glass":false,"first":832815,"count":1347},{"center":[-50.5,8.04,-5.62],"half":[3.02,3.81,5.76],"glass":false,"first":834162,"count":105},{"center":[-45.96,8.04,-8.05],"half":[7.56,3.81,8.18],"glass":false,"first":834267,"count":8388},{"center":[-45.96,8.21,-5.17],"half":[7.56,4.01,6.05],"glass":false,"first":842655,"count":8748},{"center":[0.84,6.92,-5.17],"half":[59.63,6.87,6.05],"glass":false,"first":851403,"count":8439},{"center":[0.6,2.31,-5.41],"half":[59.88,2.26,5.8],"glass":false,"first":859842,"count":5070},{"center":[-45.96,2.19,-4.68],"half":[7.58,2.14,6.53],"glass":false,"first":864912,"count":20766},{"center":[-34.63,2.2,-1.36],"half":[6.89,2.29,9.87],"glass":false,"first":885678,"count":12363},{"center":[-35.25,2.09,-5.57],"half":[6.32,2.19,5.79],"glass":false,"first":898041,"count":7266},{"center":[-35.25,8.2,-5.43],"half":[6.27,4,5.79],"glass":false,"first":905307,"count":2358},{"center":[-35.25,8.04,-8.06],"half":[6.27,3.81,8.19],"glass":false,"first":907665,"count":5298},{"center":[-35.25,8.2,-4.38],"half":[6.27,4,6.85],"glass":false,"first":912963,"count":7806},{"center":[-35.25,2.19,-4.68],"half":[6.29,2.14,6.53],"glass":false,"first":920769,"count":11988},{"center":[-26.97,2.13,-1.36],"half":[8.04,2.23,9.87],"glass":false,"first":932757,"count":14091},{"center":[-27.45,2.09,-5.57],"half":[7.6,2.19,5.79],"glass":false,"first":946848,"count":8364},{"center":[-27.28,8.21,-5.17],"half":[7.73,4.01,6.05],"glass":false,"first":955212,"count":2244},{"center":[-27.45,8.04,-5.62],"half":[7.56,3.81,5.76],"glass":false,"first":957456,"count":420},{"center":[-27.28,8.21,-5.17],"half":[7.73,4.01,6.05],"glass":false,"first":957876,"count":8172},{"center":[-27.27,2.19,-4.68],"half":[7.76,2.14,6.53],"glass":false,"first":966048,"count":16353},{"center":[-14.19,2.24,-1.36],"half":[8.82,2.33,9.87],"glass":false,"first":982401,"count":16089},{"center":[-16.91,2.46,-6.11],"half":[6.15,2.56,6.33],"glass":false,"first":998490,"count":6624},{"center":[-14.19,8.25,-5.17],"half":[8.82,4.05,6.05],"glass":false,"first":1005114,"count":11148},{"center":[-16.13,8.04,-7.59],"half":[6.88,3.81,7.73],"glass":false,"first":1016262,"count":12132},{"center":[-14.19,8.21,-4.38],"half":[8.82,4.01,6.85],"glass":false,"first":1028394,"count":10164},{"center":[-14.2,5.56,-4.68],"half":[8.83,5.64,6.53],"glass":false,"first":1038558,"count":18255},{"center":[-2.95,2.24,-1.36],"half":[7.91,2.33,9.87],"glass":false,"first":1056813,"count":10317},{"center":[-0.22,2.09,-5.57],"half":[5.23,2.19,5.79],"glass":false,"first":1067130,"count":1440},{"center":[-2.86,8.25,-5.43],"half":[7.82,4.05,5.79],"glass":false,"first":1068570,"count":52185},{"center":[-2.55,8.04,-7.22],"half":[7.51,3.81,7.36],"glass":false,"first":1120755,"count":1656},{"center":[-2.95,8.04,-5.43],"half":[7.91,3.83,5.79],"glass":false,"first":1122411,"count":17049},{"center":[-2.94,5.54,-5.41],"half":[7.92,5.66,5.8],"glass":false,"first":1139460,"count":37920},{"center":[4.52,2.2,-1.36],"half":[6.79,2.29,9.87],"glass":false,"first":1177380,"count":12060},{"center":[4.89,2.09,-5.57],"half":[6.01,2.19,5.79],"glass":false,"first":1189440,"count":4944},{"center":[4.89,5.99,-5.43],"half":[5.97,5.88,5.79],"glass":false,"first":1194384,"count":2082},{"center":[4.89,5.99,-5.62],"half":[5.97,5.87,5.76],"glass":false,"first":1196466,"count":438},{"center":[4.89,8.04,-4.38],"half":[5.97,3.83,6.85],"glass":false,"first":1196904,"count":7242},{"center":[4.89,2.19,-4.69],"half":[5.99,2.14,6.54],"glass":false,"first":1204146,"count":11304},{"center":[14.86,2.13,-1.36],"half":[7.43,2.23,9.87],"glass":false,"first":1215450,"count":16752},{"center":[14.86,2.26,-6.45],"half":[7.48,2.36,6.67],"glass":false,"first":1232202,"count":10932},{"center":[14.86,6.17,-5.17],"half":[7.43,6.05,6.05],"glass":false,"first":1243134,"count":3492},{"center":[14.86,5.99,-8.1],"half":[7.43,5.87,8.23],"glass":false,"first":1246626,"count":13599},{"center":[14.86,8.21,-5.17],"half":[7.43,4.01,6.05],"glass":false,"first":1260225,"count":12180},{"center":[14.86,2.19,-4.69],"half":[7.45,2.14,6.54],"glass":false,"first":1272405,"count":18246},{"center":[26.15,2.2,-1.36],"half":[7.88,2.29,9.87],"glass":false,"first":1290651,"count":14271},{"center":[26.6,2.09,-5.57],"half":[7.47,2.19,5.79],"glass":false,"first":1304922,"count":13689},{"center":[26.6,8.21,-5.17],"half":[7.42,4.01,6.05],"glass":false,"first":1318611,"count":2667},{"center":[26.6,8.04,-7.11],"half":[7.42,3.81,7.25],"glass":false,"first":1321278,"count":732},{"center":[26.6,8.21,-4.38],"half":[7.42,4.01,6.85],"glass":false,"first":1322010,"count":11067},{"center":[26.6,2.19,-4.68],"half":[7.44,2.14,6.53],"glass":false,"first":1333077,"count":17679},{"center":[35,2.13,-1.36],"half":[6.43,2.23,9.87],"glass":false,"first":1350756,"count":9171},{"center":[35.55,2.24,-6.43],"half":[5.93,2.33,6.64],"glass":false,"first":1359927,"count":12105},{"center":[35.45,8.21,-5.17],"half":[5.98,4.01,6.05],"glass":false,"first":1372032,"count":2379},{"center":[35.55,8.04,-8.14],"half":[5.89,3.81,8.28],"glass":false,"first":1374411,"count":9102},{"center":[35.45,8.21,-5.17],"half":[5.98,4.01,6.05],"glass":false,"first":1383513,"count":9879},{"center":[35.45,2.19,-4.68],"half":[6.01,2.14,6.53],"glass":false,"first":1393392,"count":12513},{"center":[0,2.13,-1.36],"half":[79.48,2.23,9.87],"glass":false,"first":1405905,"count":13887},{"center":[45.13,2.24,-8.71],"half":[6.85,2.33,9.71],"glass":false,"first":1419792,"count":15147},{"center":[45.13,8.21,-5.17],"half":[6.81,4.01,6.05],"glass":false,"first":1434939,"count":2814},{"center":[45.13,8.04,-7.89],"half":[6.81,3.81,8.03],"glass":false,"first":1437753,"count":4551},{"center":[45.13,8.21,-5.17],"half":[6.81,4.01,6.05],"glass":false,"first":1442304,"count":9978},{"center":[45.13,2.19,-4.68],"half":[6.83,2.14,6.53],"glass":false,"first":1452282,"count":19248},{"center":[54.98,2.3,-1.36],"half":[6.25,2.39,9.87],"glass":false,"first":1471530,"count":9666},{"center":[51.92,2.09,-5.57],"half":[3.14,2.19,5.79],"glass":false,"first":1481196,"count":2673},{"center":[54.7,7.27,-5.17],"half":[5.87,4.95,6.05],"glass":false,"first":1483869,"count":48480},{"center":[51.92,8.04,-5.62],"half":[3.09,3.81,5.76],"glass":false,"first":1532349,"count":315},{"center":[54.7,8.21,-2.13],"half":[5.87,4.01,9.1],"glass":false,"first":1532664,"count":33108},{"center":[54.69,5.54,-4.68],"half":[5.89,5.66,6.53],"glass":false,"first":1565772,"count":32160},{"center":[-8.4,2.24,10.64],"half":[64.13,2.33,7.87],"glass":false,"first":1597932,"count":6090},{"center":[-2.4,7.87,16.11],"half":[58.13,3.35,2.4],"glass":false,"first":1604022,"count":3276},{"center":[8.89,2.24,4.14],"half":[62.42,2.33,4.37],"glass":false,"first":1607298,"count":4572},{"center":[62.66,5.56,-2.06],"half":[7.69,5.64,2.45],"glass":false,"first":1611870,"count":1860},{"center":[59.81,7.87,-2.12],"half":[0.76,3.35,2.39],"glass":false,"first":1613730,"count":2580},{"center":[3.52,7.87,-0.64],"half":[57.05,3.35,0.91],"glass":false,"first":1616310,"count":510},{"center":[-64.22,5.56,16.16],"half":[9.24,5.64,2.36],"glass":false,"first":1616820,"count":954},{"center":[-57.73,8.6,16.21],"half":[2.75,2.62,2.3],"glass":false,"first":1617774,"count":912},{"center":[-57.73,7.76,16.31],"half":[2.75,3.46,2.2],"glass":false,"first":1618686,"count":23850},{"center":[25.07,6.77,16.21],"half":[2.75,4.45,2.3],"glass":false,"first":1642536,"count":24756},{"center":[0,-0.39,7],"half":[79.48,0.47,37.52],"glass":false,"first":1667292,"count":24},{"center":[0,-0.39,44.5],"half":[79.48,0.47,0.03],"glass":false,"first":1667316,"count":12},{"center":[0,-0.39,7],"half":[79.48,0.47,37.52],"glass":false,"first":1667328,"count":24},{"center":[79.45,-0.39,7],"half":[0.03,0.47,37.52],"glass":false,"first":1667352,"count":12},{"center":[0,2.19,7.6],"half":[79.48,2.22,10.56],"glass":false,"first":1667364,"count":894},{"center":[0,0.06,16.5],"half":[79.48,0.08,0.03],"glass":false,"first":1668258,"count":6},{"center":[0,2.12,7.6],"half":[79.48,2.15,10.56],"glass":false,"first":1668264,"count":240},{"center":[74.89,0.07,7],"half":[4.59,0.1,9.53],"glass":false,"first":1668504,"count":138},{"center":[0,2.19,5.77],"half":[79.48,2.19,6.65],"glass":false,"first":1668642,"count":5676},{"center":[0.24,0.15,10.88],"half":[79.71,0.09,2.99],"glass":false,"first":1674318,"count":2832},{"center":[0,2.2,9.53],"half":[79.48,2.2,6.75],"glass":false,"first":1677150,"count":4995},{"center":[0.24,0.15,5.15],"half":[79.71,0.09,5.37],"glass":false,"first":1682145,"count":4128},{"center":[65.06,0.14,10.81],"half":[6.25,0.03,2.92],"glass":false,"first":1686273,"count":3042},{"center":[-64.61,0.77,6.1],"half":[6.65,0.77,6.32],"glass":false,"first":1689315,"count":9432},{"center":[-65.01,0.08,7.6],"half":[4.35,0.11,10.53],"glass":false,"first":1698747,"count":168},{"center":[-76.04,4.62,-0.48],"half":[1.49,0.61,1.2],"glass":false,"first":1698915,"count":174},{"center":[-76.6,4.89,2.5],"half":[2.05,1.1,3.06],"glass":false,"first":1699089,"count":528},{"center":[-76.4,4.76,12.46],"half":[1.89,1.07,3.97],"glass":false,"first":1699617,"count":555},{"center":[-76.18,4.11,16.15],"half":[1.09,0.41,0.27],"glass":false,"first":1700172,"count":12},{"center":[39.01,5.51,35.22],"half":[16.77,5.44,3.98],"glass":false,"first":1700184,"count":3222},{"center":[31.73,5.53,35.17],"half":[9.5,5.41,3.9],"glass":false,"first":1703406,"count":24},{"center":[39.01,7.99,35.17],"half":[16.85,2.98,3.98],"glass":false,"first":1703430,"count":954},{"center":[31.73,10.8,35.17],"half":[9.57,0.16,3.98],"glass":false,"first":1704384,"count":12},{"center":[50.35,5.44,37.78],"half":[5.43,5.32,0.04],"glass":false,"first":1704396,"count":12},{"center":[50.35,10.62,37.88],"half":[5.5,0.16,0.03],"glass":false,"first":1704408,"count":6},{"center":[43.79,2.07,-15.45],"half":[4.28,2.01,4.28],"glass":false,"first":1704414,"count":3120},{"center":[39.87,2.82,-18.47],"half":[0.68,0.8,0.86],"glass":false,"first":1707534,"count":132},{"center":[-41.45,7.96,-16.23],"half":[0.21,0.31,0.19],"glass":false,"first":1707666,"count":87},{"center":[-39.53,7.79,-16.22],"half":[0.04,0.03,0.04],"glass":false,"first":1707753,"count":15},{"center":[17.04,9.07,-16.16],"half":[0.97,1.12,0.19],"glass":false,"first":1707768,"count":105},{"center":[38.8,9.21,-16.53],"half":[1.16,1.35,0.55],"glass":false,"first":1707873,"count":345},{"center":[-52.51,1.31,16.27],"half":[2.26,1.19,0.06],"glass":true,"first":1708218,"count":108},{"center":[-44.31,1.53,19.92],"half":[4.07,1.41,3.73],"glass":true,"first":1708326,"count":396},{"center":[-34.03,1.53,19.92],"half":[5.95,1.41,3.73],"glass":true,"first":1708722,"count":456},{"center":[-25.8,1.53,19.92],"half":[5.56,1.41,3.73],"glass":true,"first":1709178,"count":300},{"center":[-13.14,1.53,19.92],"half":[6.84,1.41,3.73],"glass":true,"first":1709478,"count":372},{"center":[-4.42,1.53,19.92],"half":[6.64,1.41,3.73],"glass":true,"first":1709850,"count":264},{"center":[5.58,1.53,19.92],"half":[6.64,1.41,3.73],"glass":true,"first":1710114,"count":252},{"center":[14.84,1.53,19.92],"half":[7.38,1.41,3.73],"glass":true,"first":1710366,"count":240},{"center":[24.32,1.53,19.92],"half":[6.86,1.41,3.73],"glass":true,"first":1710606,"count":156},{"center":[32.05,1.53,19.92],"half":[4.14,1.41,3.73],"glass":true,"first":1710762,"count":300},{"center":[46.17,1.53,19.92],"half":[5.9,1.41,3.73],"glass":true,"first":1711062,"count":384},{"center":[51.44,1.53,16.26],"half":[4.14,1.41,0.08],"glass":true,"first":1711446,"count":156},{"center":[-50.5,1.53,-2.26],"half":[2.88,1.41,0.08],"glass":true,"first":1711602,"count":54},{"center":[-45.96,1.53,-2.58],"half":[7.42,1.41,0.39],"glass":true,"first":1711656,"count":252},{"center":[-44.5,1.47,-9.62],"half":[1.56,0.3,0.03],"glass":true,"first":1711908,"count":36},{"center":[-35.25,1.53,-2.58],"half":[6.14,1.41,0.39],"glass":true,"first":1711944,"count":198},{"center":[-27.45,1.53,-2.58],"half":[7.42,1.41,0.39],"glass":true,"first":1712142,"count":324},{"center":[-31.99,1.47,-9.62],"half":[1.56,0.3,0.03],"glass":true,"first":1712466,"count":36},{"center":[-15.38,1.53,-2.26],"half":[4.42,1.41,0.08],"glass":true,"first":1712502,"count":216},{"center":[-0.21,1.82,-2.26],"half":[5.04,1.7,0.08],"glass":true,"first":1712718,"count":144},{"center":[4.89,1.53,-2.26],"half":[5.83,1.41,0.08],"glass":true,"first":1712862,"count":144},{"center":[14.86,1.53,-2.26],"half":[7.3,1.41,0.08],"glass":true,"first":1713006,"count":288},{"center":[25.11,1.53,-2.69],"half":[5.8,1.41,0.51],"glass":true,"first":1713294,"count":306},{"center":[35.56,1.53,-2.58],"half":[5.74,1.41,0.39],"glass":true,"first":1713600,"count":216},{"center":[45.13,1.53,-2.58],"half":[6.67,1.41,0.39],"glass":true,"first":1713816,"count":252},{"center":[51.92,1.53,-2.26],"half":[2.96,1.41,0.08],"glass":true,"first":1714068,"count":90}],"streetLamps":[[-25,2.4],[-5,2.4],[16,2.4],[39,2.4],[-39,11.6],[-16,11.6],[5,11.6],[26,11.6]],"planters":[[-47.5,10.5,2.66],[-29,10.5,2.46],[-20.12,3.5,2.05],[-1.07,10.5,2.35],[7.34,3.5,2.45],[19.19,10.5,1.78],[31.32,3.5,2.4],[52.18,3.5,2.06]]};
  const floor = levelHeights[0];
  const {start,end}=walkExtent;
  const streetMid=streetWidth/2;
  const fullTurn = 2 * Math.PI;
  const keys = new Set();
  const movementKeys = ['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight','ShiftLeft','ShiftRight'];
  const planterXz = planters.map(([x,z,w])=>[x,streetWidth-z,w]);
  const section = byId('sceneTag');
  const player = {x:start,z:streetMid,foot:floor,yaw:0,pitch:0.087};
  const orbit = {angle:-0.28,elevation:1.05,range:88};
  const sun = unit([-0.58,1,0.66]);
  const drawSize = 2048;
  const shopPane=byId('shopPane');
  const shopToggle=byId('openShops');
  const shopSearch=byId('shopSearch');
  const shopResults=byId('shopResults');
  const shopDetails=byId('shopDetails');
  const photoDialog=byId('photoDialog');
  const photoImage=byId('photoDialogImage');
  const photoFrame=byId('photoDialogFrame');
  const photoActualSize=byId('photoActualSize');
  const roomTools=byId('roomTools');
  const roomMenu=byId('roomMenu');
  const stairPicker=byId('stairPicker');
  const entrancePicker=byId('entrancePicker');
  const entranceRoutes=entrances.map(entrance=>({
    ...entrance,
    roads:entrance.roads?.length?entrance.roads:[{
      minX:entrance.x-entrance.width/2,maxX:entrance.x+entrance.width/2,
      minZ:entrance.inner,maxZ:entrance.outer,
    }],
  }));
  for(const stair of stairways) stairPicker.append(new Option(stair.name,stair.key));
  for(const entrance of entranceRoutes) entrancePicker.append(new Option(entrance.name,entrance.id));
  entrancePicker.hidden=!entranceRoutes.length;
  const survey=JSON.parse(byId('shop-data').textContent);
  const shopRecords=normalizeShops(survey.shops);
  const shopCollection=byId('shopCollection');
  if(survey.collection?.summary) {
    shopCollection.textContent=survey.collection.summary;
    shopCollection.hidden=false;
  }
  const locatedShops=shopRecords.filter(shop=>shop.location);
  const modeledRooms=shopRecords.filter(shop=>shop.room);
  const displayBoards=modeledRooms.flatMap(shop=>shop.room.boards.map(board=>({shop,board})));
  let mode = 'walk';
  let dirty = true;
  let evening=false;
  let showPins=true;
  const lampLocations=streetLamps.map(([x,z])=>[x,streetWidth-z]);
  const outdoorBlocks=modeledRooms.flatMap(({room})=>room.patio??[]);
  outdoorBlocks.push({minX:storefrontRuns.south.start-5.14,maxX:storefrontRuns.south.start,minZ:-5.72,maxZ:.24});
  for(const [side,modules] of Object.entries(storefrontModules)){
    for(const m of modules){
      if(m.type==='stair')continue;
      const x=m.x-m.width*.5+.078, z=side==='north'?streetWidth:0;
      outdoorBlocks.push({minX:x-.23,maxX:x+.23,minZ:z-.16,maxZ:z+.16});
    }
  }
  let tourLevel = 0;
  let selectedShop = null;
  let photoObserver = null;
  let photoDialogUrl = null;
  const thumbUrls = new Map();

  function clamp(value,lo,hi) { return Math.max(lo,Math.min(hi,value)); }
  function sub(a,b) { return a.map((value,i) => value-b[i]); }
  function dot(a,b) { return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]; }
  function cross(a,b) { return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]; }
  function unit(v) { const size=Math.hypot(...v); return v.map(value=>value/size); }

  function asText(value) {
    return ['string','number'].includes(typeof value)?String(value).trim():'';
  }

  function loadRoom(room) {
    if(!room||!['left','right'].includes(room.side)) return null;
    if(!['x','facadeZ','backZ','minX','maxX','doorMinX','doorMaxX','floorY'].every(key=>Number.isFinite(room[key]))) return null;
    const boards=(room.boards??[]).filter(board=>/^shop-photo-\d+$/.test(board.asset)&&byId(board.asset)&&board.corners?.length===4)
      .map(board=>({...board,corners:fitPanel(board)}));
    return {...room,boards,inward:Math.sign(room.backZ-room.facadeZ),obstacles:room.obstacles??[]};
  }

  function fitPanel({corners,width,height,fit}) {
    if(fit==='measured') return corners;
    const [topLeft,topRight,bottomRight,bottomLeft]=corners;
    const panelWidth=Math.hypot(...sub(topRight,topLeft));
    const panelHeight=Math.hypot(...sub(bottomLeft,topLeft));
    const center=topLeft.map((value,index)=>(value+bottomRight[index])/2);
    const scale=Math.min(panelWidth/width,panelHeight/height);
    const margins=[scale*width/panelWidth,scale*height/panelHeight];
    if(!margins.every(Number.isFinite)) return corners;
    return corners.map(point=>point.map((value,i)=>center[i]+(value-center[i])*(i===1?margins[1]:margins[0])));
  }

  function normalizeShops(raw) {
    return (Array.isArray(raw)?raw:[]).flatMap(record=>{
      if(!record || typeof record!=='object') return [];
      const name=asText(record.name);
      if(!name) return [];
      const floorIndex=Number(asText(record.floor).replace(/\s*(层|f)$/i,''))-1;
      const validFloor=Number.isInteger(floorIndex)&&floorIndex>=0&&floorIndex<levelHeights.length;
      const x=asText(record.x)===''?NaN:Number(record.x);
      const side=asText(record.side).toLowerCase();
      const frontage=Number(record.frontageM);
      const run=storefrontRuns[side==='left'?'south':'north'];
      const limits=floorIndex===0?[start,end]:[run.start,run.end];
      const location=!record.locationUnconfirmed&&validFloor&&['left','right'].includes(side)&&x>=limits[0]&&x<=limits[1]
        ? {floorIndex,side,x,frontage:frontage>0?frontage:null}
        : null;
      const details=record.details&&!Array.isArray(record.details)&&typeof record.details==='object'
        ? Object.entries(record.details).map(([label,value])=>[asText(label),asText(value)]).filter(([label,value])=>label&&value)
        : [];
      const menu=(Array.isArray(record.menu)?record.menu:[]).flatMap(item=>{
        if(!item || typeof item!=='object' || !asText(item.name)) return [];
        const price=typeof item.price==='number'&&Number.isFinite(item.price)?`¥${item.price}`:asText(item.price);
        return [{name:asText(item.name),price,detail:asText(item.detail)}];
      });
      const photos=(Array.isArray(record.photos)?record.photos:[]).flatMap(photo=>{
        const asset=asText(photo?.asset);
        if(!/^shop-photo-\d+$/.test(asset)||!byId(asset)) return [];
        const thumb=asText(photo.thumbnail);
        const thumbnail=/^shop-photo-\d+$/.test(thumb)&&byId(thumb)?thumb:asset;
        return [{label:asText(photo.label)||'调研照片',sourceName:asText(photo.sourceName),asset,thumbnail}];
      });
      return [{id:asText(record.id),name,floor:validFloor?floorIndex+1:null,side,
        address:asText(record.address),category:asText(record.category),description:asText(record.description),hours:asText(record.hours),source:asText(record.source),locationNote:asText(record.locationNote),details,menu,photos,location,room:loadRoom(record.room)}];
    });
  }

  function element(tag,text='',name='') {
    const result=document.createElement(tag);
    result.textContent=text;
    if(name) result.className=name;
    return result;
  }

  function shopMeta(shop) {
    const floorLabel=shop.floor?`${shop.floor} 层`:'';
    const side=shop.side==='left'?'南栋':shop.side==='right'?'北栋':'';
    return [shop.category,[floorLabel,side].filter(Boolean).join(' '),shop.address].filter(Boolean).join(' · ');
  }

  const normalizedSearch=text=>text.normalize('NFKC').toLocaleLowerCase('zh-CN');
  function listShops() {
    const query=normalizedSearch(shopSearch.value).trim().split(/\s+/).filter(Boolean);
    const results=shopRecords.filter(shop=>{
      const index=normalizedSearch([shop.name,shop.id,shopMeta(shop),shop.description,...shop.details.flat(),...shop.menu.flatMap(dish=>[dish.name,dish.detail]),...shop.photos.map(photo=>photo.label)].join(' '));
      return query.every(word=>index.includes(word));
    });
    byId('shopSearchFields').hidden=!shopRecords.length;
    byId('shopMatch').textContent=shopRecords.length
      ? results.length?`共 ${results.length} 家店铺`:'没有符合搜索条件的店铺。'
      : '当前版本尚未导入店铺资料。';
    const fragment=document.createDocumentFragment();
    for(const shop of results) {
      const item=element('button','','shop-row');
      item.type='button';
      item.setAttribute('aria-pressed',String(selectedShop===shop));
      item.append(element('strong',shop.name));
      const meta=shopMeta(shop);
      if(meta) item.append(element('span',meta,'hint'));
      const dishes=query.length?shop.menu.filter(dish=>query.some(word=>normalizedSearch(dish.name).includes(word))):[];
      if(dishes.length) item.append(element('span',dishes.slice(0,3).map(d=>[d.name,d.price].filter(Boolean).join(' ')).join(' · ')+(dishes.length>3?' 等 '+dishes.length+' 项':''),'found-dishes'));
      item.addEventListener('click',()=>showShop(shop));
      fragment.append(item);
    }
    shopResults.replaceChildren(fragment);
  }

  function openCatalog() {
    keys.clear();
    if(mode==='tour')switchMode('walk');
    shopPane.hidden=false;
    shopToggle.setAttribute('aria-expanded','true');
  }

  function closeCatalog() {
    shopPane.hidden=true;
    shopToggle.setAttribute('aria-expanded','false');
    shopToggle.focus();
  }

  function openPhotoUrl(asset) {
    return byId(asset).dataset.src;
  }

  function showPhoto(photo,shop,set=shop.photos) {
    keys.clear();
    photoDialogUrl=openPhotoUrl(photo.asset);
    byId('photoDialogTitle').textContent=`${shop.name} · ${photo.label}`;
    const cycle=byId('cyclePhoto');
    const i=set.findIndex(p=>p.asset===photo.asset);
    cycle.hidden=i<0||set.length<2;
    cycle.textContent=`下一张（${i+1}/${set.length}）`;
    cycle.onclick=()=>showPhoto(set[(i+1)%set.length],shop,set);
    byId('photoDialogSource').textContent=photo.sourceName;
    photoImage.alt=`${shop.name} ${photo.label}`;
    photoImage.src=photoDialogUrl;
    photoFrame.classList.remove('is-expanded');
    photoActualSize.setAttribute('aria-pressed','false');
    photoFrame.scrollTop=0;
    photoFrame.scrollLeft=0;
    if(!photoDialog.open) photoDialog.showModal();
  }

  photoActualSize.addEventListener('click',()=>{
    const expanded=photoFrame.classList.toggle('is-expanded');
    photoActualSize.setAttribute('aria-pressed',String(expanded));
  });
  photoDialog.addEventListener('close',()=>{
    photoImage.removeAttribute('src');
    photoDialogUrl=null;
  });

  function clearShopThumbnails() {
    photoObserver?.disconnect();
    photoObserver=null;
    thumbUrls.clear();
  }

  function renderShopPhotos(shop) {
    const photos=element('div','','shop-photo-grid');
    function loadThumbnail(button) {
      const image=button.querySelector('img');
      const thumbnail=button.dataset.asset;
      if(!thumbUrls.has(thumbnail)) thumbUrls.set(thumbnail,openPhotoUrl(thumbnail));
      image.src=thumbUrls.get(thumbnail);
    }
    if(typeof IntersectionObserver==='function') {
      photoObserver=new IntersectionObserver(entries=>{
        for(const {target,isIntersecting} of entries) {
          if(!isIntersecting||!target.isConnected) continue;
          loadThumbnail(target);
          photoObserver?.unobserve(target);
        }
      },{root:shopPane,rootMargin:'64px'});
    }
    for(const photo of shop.photos) {
      const button=element('button','','shop-photo');
      button.type='button';
      button.dataset.asset=photo.thumbnail;
      button.setAttribute('aria-label',`查看${photo.label}`);
      if(photo.sourceName) button.title=photo.sourceName;
      const preview=element('span','','shop-photo-preview');
      const status=element('span','正在加载');
      const image=element('img');
      image.alt='';
      image.decoding='async';
      image.addEventListener('load',()=>{status.hidden=true;});
      image.addEventListener('error',()=>{status.textContent='无法预览';image.hidden=true;});
      preview.append(status,image);
      button.append(preview,element('span',photo.label));
      button.addEventListener('click',()=>showPhoto(photo,shop));
      photos.append(button);
      if(photoObserver) photoObserver.observe(button);
      else loadThumbnail(button);
    }
    return photos;
  }

  function showShop(shop) {
    selectedShop=shop;
    openCatalog();
    listShops();
    clearShopThumbnails();
    const actions=element('div','','shop-actions');
    const heading=element('h3',shop.name);
    heading.tabIndex=-1;
    actions.append(heading);
    if(shop.location) {
      const find=element('button','在模型中定位');
      find.type='button';
      find.addEventListener('click',()=>locateShop(shop));
      actions.append(find);
    }
    if(shop.room) {
      const enter=element('button','进入店铺','enter-shop');
      enter.type='button';
      enter.addEventListener('click',()=>enterShop(shop));
      actions.append(enter);
      if(location.protocol==='https:'||location.hostname==='127.0.0.1'||location.hostname==='localhost'){
        const share=element('button','复制店铺链接');
        share.type='button';
        share.addEventListener('click',async()=>{
          const link=new URL(location.pathname,location.origin);
          link.hash='shop='+encodeURIComponent(shop.id);
          try {
            await navigator.clipboard.writeText(link.href);
            share.textContent='链接已复制';
            setTimeout(()=>{share.textContent='复制店铺链接';},2200);
          } catch {
            let input=actions.querySelector('input');
            if(!input){input=element('input');input.readOnly=true;input.style.width='100%';input.setAttribute('aria-label','店铺链接');actions.append(input);}
            input.value=link.href;input.select();share.textContent='手动复制链接';
          }
        });
        actions.append(share);
      }
    }
    shopDetails.replaceChildren(actions);
    const meta=shopMeta(shop);
    if(meta) shopDetails.append(element('p',meta,'shop-meta'));
    const menuBoards=shop.room?.boards.filter(p=>p.kind==='menu')??[];
    if(menuBoards.length) {
      const menuButton=element('button',menuBoards.length>1?'查看实拍菜单（'+menuBoards.length+' 张）':'查看实拍菜单');
      menuButton.addEventListener('click',()=>showPhoto(menuBoards[0],shop,menuBoards));
      shopDetails.append(menuButton);
    }
    if(shop.description) shopDetails.append(element('p',shop.description));
    if(shop.hours || shop.details.length) {
      const fields=element('dl','','shop-fields');
      const values=shop.hours?[['营业时间',shop.hours],...shop.details]:shop.details;
      for(const [label,value] of values) {
        const pair=element('div','','shop-field');
        pair.append(element('dt',label),element('dd',value));
        fields.append(pair);
      }
      shopDetails.append(fields);
    }
    if(!shop.location) shopDetails.append(element('p','店铺在模型中的位置待核实。','shop-meta'));
    if(shop.locationNote) shopDetails.append(element('p',shop.locationNote,'shop-meta'));
    const dimensions=shop.room?.dimensionBasis;
    if(dimensions) {
      const measurements=[
        ['外侧开间',dimensions.frontage==='现场测量开间'?dimensions.frontageM:undefined],
        ['内侧门面宽',dimensions.recessedFaceM],['高',dimensions.recessedHeightM],
        ['门洞宽',dimensions.measuredDoorM],['高',dimensions.measuredDoorHeightM],
        ['招牌高',dimensions.measuredSignHeightM],['左侧固定玻璃宽',dimensions.measuredLeftGlazingM],
      ].filter(([,value])=>Number.isFinite(value));
      if(measurements.length) {
        const line=measurements.map(([label,value])=>`${label} ${value} 米`).join('，');
        shopDetails.append(element('p',`现场标注 · ${line}`,'shop-meta'));
      }
    }
    if(asText(shop.room?.layoutBasis)) shopDetails.append(element('p',shop.room.layoutBasis,'shop-meta'));
    if(shop.menu.length) {
      shopDetails.append(element('h4',shop.category==='餐厅' || shop.category==='饮品'?'菜单':'菜单与价目'));
      const date=survey.collection?.date;
      if(/^\d{4}-\d{2}-\d{2}$/.test(date??'')) {
        const [year,month,day]=date.split('-').map(Number);
        shopDetails.append(element('p',`记录为 ${year} 年 ${month} 月 ${day} 日采集价。`,'shop-meta'));
      }
      const list=element('ul','','shop-menu');
      for(const dish of shop.menu) {
        const item=element('li');
        const name=element('div');
        name.append(element('span',dish.name));
        if(dish.detail) name.append(element('span',dish.detail,'hint'));
        item.append(name);
        if(dish.price) item.append(element('span',dish.price,'cost'));
        list.append(item);
      }
      shopDetails.append(list);
    } else shopDetails.append(element('p',shop.photos.some(({label})=>/菜单|价目/.test(label))?'菜单详见下方照片。':'暂无已导入的菜单。','shop-meta'));
    if(shop.photos.length) {
      shopDetails.append(element('h4','实拍招牌与菜单'),renderShopPhotos(shop));
    }
    if(shop.source) shopDetails.append(element('p',`来源 · ${shop.source}`,'shop-source'));
    shopDetails.hidden=false;
    shopPane.scrollTop=0;
    heading.focus({preventScroll:true});
    dirty=true;
  }

  function locateShop({location,room}) {
    const {x,side,floorIndex}=location;
    const left=side==='left';
    const deck=(balconyBounds.inner+balconyBounds.outer)/2;
    const bounds=floorIndex===0?walkExtent:storefrontRuns[left?'south':'north'];
    const {start:minX,end:maxX}=bounds;
    const door=room?(room.doorMinX+room.doorMaxX)*.5:x;
    player.x=clamp(door,minX+.23,maxX-.23);
    player.z=floorIndex===0?streetMid:left?deck:streetWidth-deck;
    player.foot=levelHeights[floorIndex];
    const targetZ=room?.facadeZ??shopFacadeZ(side,floorIndex);
    player.yaw=Math.atan2(targetZ-player.z,door-player.x);
    player.pitch=.085;
    closeCatalog();
    switchMode('walk');
    canvas.focus({preventScroll:true});
  }

  function enterShop(shop) {
    const room=shop.room;
    const x=(room.doorMinX+room.doorMaxX)/2;
    const entryDepth=[.80,.59,.42,.31].find(depth=>roomAllows(room,x,room.facadeZ+room.inward*depth));
    if(entryDepth===undefined) {
      if(shop.location) locateShop(shop);
      return;
    }
    selectedShop=shop;
    Object.assign(player,{x,z:room.facadeZ+room.inward*entryDepth,foot:room.floorY,yaw:room.inward*Math.PI/2,pitch:0});
    closeCatalog();
    switchMode('walk');
    canvas.focus({preventScroll:true});
  }

  function leaveRoom() {
    const active=insideShop();
    if(!active) return;
    const room=active.room;
    Object.assign(player,{x:(room.doorMinX+room.doorMaxX)/2,z:streetMid,foot:floor,yaw:room.inward*Math.PI/2,pitch:.085});
    switchMode('walk');
    canvas.focus({preventScroll:true});
  }

  const shopPins=new Map(locatedShops.map(shop=>{
    const pin=element('button',shop.name,'shop-pin');
    pin.type='button';
    pin.hidden=true;
    pin.addEventListener('click',()=>showShop(shop));
    byId('shopPins').append(pin);
    return [shop,pin];
  }));

  shopToggle.addEventListener('click',()=>{
    if(!shopPane.hidden) {closeCatalog();return;}
    openCatalog();
    listShops();
    (shopRecords.length?shopSearch:byId('closeShops')).focus();
  });
  byId('closeShops').addEventListener('click',closeCatalog);
  byId('leaveShop').addEventListener('click',leaveRoom);
  byId('roomInfo').addEventListener('click',()=>{const shop=insideShop();if(shop)showShop(shop);});
  roomMenu.addEventListener('click',()=>{
    const shop=insideShop();
    const boards=shop?.room.boards.filter(item=>item.kind==='menu');
    if(boards?.length) showPhoto(boards[0],shop,boards);
  });
  shopSearch.addEventListener('input',()=>{
    shopDetails.hidden=true;
    clearShopThumbnails();
    listShops();
  });
  shopPane.addEventListener('keydown',event=>{if(event.key==='Escape') closeCatalog();});

  function shopFacadeZ(side,floorIndex,offset=0) {
    const z=(storefrontOffsets[floorIndex]??0)+offset;
    return side==='left'?z:streetWidth-z;
  }

  function facadeShops(view) {
    if(insideShop()) return [];
    return locatedShops.filter(({location,room})=>{
      if(mode!=='aerial'&&location.floorIndex!==nearestLevel()) return false;
      const z=room?.facadeZ??shopFacadeZ(location.side,location.floorIndex);
      return location.side==='left'?view.eye[2]>=z:view.eye[2]<=z;
    });
  }

  function cameraSpread(aspect) {
    return mode==='aerial'?.54:clamp(.66/aspect,.57,1.14);
  }

  function drawShopPins() {
    if(!shopPins.size) return;
    byId('shopPins').hidden=!showPins;
    if(!showPins)return;
    const {clientWidth:width,clientHeight:height}=canvas;
    if(!width || !height) return;
    const aspect=width/height;
    const view=camera(aspect);
    const vertical=cameraSpread(aspect);
    const candidates=facadeShops(view).flatMap(shop=>{
      const {x,side,floorIndex}=shop.location;
      const z=shop.room?shop.room.facadeZ-shop.room.inward*.20:shopFacadeZ(side,floorIndex,.20);
      const offset=sub([x,levelHeights[floorIndex]+1.94,z],view.eye);
      const depth=dot(offset,view.f);
      if(depth<.14 || (mode!=='aerial'&&depth>25)) return [];
      const px=width*(.5+dot(offset,view.r)/(2*vertical*aspect*depth));
      const py=height*(.5-dot(offset,view.u)/(2*vertical*depth));
      const maxLabel=width<650?104:150;
      const labelWidth=Math.min(maxLabel,23+[...shop.name].reduce((sum,character)=>sum+(/[^\x00-\x7F]/.test(character)?14:8),0));
      return px>=labelWidth/2+3&&px<=width-labelWidth/2-3&&py>=54&&py<=height-23?[{shop,px,py,depth,labelWidth}]:[];
    });
    candidates.sort((a,b)=>Number(b.shop===selectedShop)-Number(a.shop===selectedShop)||a.depth-b.depth);
    const visible=[];
    for(const item of candidates) {
      if(visible.length===(mode==='aerial'?9:width<650?3:5)) break;
      if(!visible.some(other=>Math.abs(item.px-other.px)<(item.labelWidth+other.labelWidth)/2+16&&Math.abs(item.py-other.py)<39)) visible.push(item);
    }
    const byShop=new Map(visible.map(item=>[item.shop,item]));
    for(const [shop,pin] of shopPins) {
      const item=byShop.get(shop);
      pin.hidden=!item;
      if(!item) continue;
      pin.style.left=`${Math.round(item.px)}px`;
      pin.style.top=`${Math.round(item.py)}px`;
      pin.setAttribute('aria-pressed',String(shop===selectedShop));
    }
  }

  function pickShop(px,py) {
    if(!locatedShops.length) return;
    const box=canvas.getBoundingClientRect();
    if(!box.width || !box.height) return;
    const view=camera(box.width/box.height);
    const spread=cameraSpread(box.width/box.height);
    const u=(2*(px-box.left)/box.width-1)*spread*box.width/box.height;
    const v=(1-2*(py-box.top)/box.height)*spread;
    const ray=view.f.map((value,i)=>value+view.r[i]*u+view.u[i]*v);
    const inside=insideShop();
    if(inside) {
      const visibleMenu=inside.room.boards.find(board=>board.kind==='menu'&&panelHit(board,view.eye,ray));
      if(visibleMenu) showPhoto(visibleMenu,inside,inside.room.boards.filter(b=>b.kind==='menu'));
      return;
    }
    let picked;
    let pickedDepth=Infinity;
    for(const shop of facadeShops(view)) {
      const {x,side,floorIndex,frontage}=shop.location;
      if(Math.abs(ray[2])<.0001) continue;
      const d=((shop.room?.facadeZ??shopFacadeZ(side,floorIndex))-view.eye[2])/ray[2];
      const hitX=view.eye[0]+ray[0]*d;
      const hitY=view.eye[1]+ray[1]*d;
      const base=levelHeights[floorIndex];
      const width=shop.room?(shop.room.maxX-shop.room.minX)/2:(frontage===null?.85:frontage/2);
      const sign=shop.room?.boards.some(board=>(board.kind==='sign'||board.label==='门前价目牌')&&panelHit(board,view.eye,ray));
      if(d>.2&&d<pickedDepth&&(sign||Math.abs(hitX-x)<width&&hitY>=base+.15&&hitY<=base+2.8)) {
        picked=shop;
        pickedDepth=d;
      }
    }
    if(picked) showShop(picked);
  }

  function panelHit(board,eye,ray) {
    const [origin,topRight,,bottomLeft]=board.corners;
    const across=sub(topRight,origin),down=sub(bottomLeft,origin);
    const normal=cross(across,down);
    const along=dot(ray,normal);
    if(along<.0001) return false;
    const distance=dot(sub(origin,eye),normal)/along;
    const hit=eye.map((value,i)=>value+distance*ray[i]-origin[i]);
    const u=dot(hit,across)/dot(across,across),v=dot(hit,down)/dot(down,down);
    return distance>.13&&u>=0&&u<=1&&v>=0&&v<=1;
  }

  function switchMode(next) {
    mode = next;
    keys.clear();
    for (const name of ['walk','tour','aerial']) byId(name).setAttribute('aria-pressed',name===mode?'true':'false');
    updateLabel();
    dirty = true;
  }

  function updateLabel() {
    const zone=player.x < -45?'入口':player.x > 47?'街尾':'步行街';
    const level=nearestLevel();
    const onStair=Math.abs(levelHeights[level]-player.foot)>.13;
    const entrance=level===0&&!onStair&&entranceRoutes.find(entry=>atEntrance(entry,player.x,player.z));
    const beyondEntrance=entrance&&entranceProgress(entrance,player.x,player.z)<entrance.portalEnd;
    const entrancePlace=beyondEntrance?(entrance.outerPlace??`${entrance.name} · 外侧`):entrance?.name;
    const place=onStair?'楼梯':level===0?entrancePlace??zone:`${player.z<streetMid?'左':'右'}侧走廊`;
    const active=insideShop();
    const text=mode==='aerial'?'街区鸟瞰':active?`1 层 · ${active.name} · 店内`:`${onStair?'楼梯':`${level+1} 层 · ${place}`} · ${mode==='tour'?'自动漫游':'自由漫游'}`;
    if(section.textContent!==text) section.textContent=text;
    for(let i=0;i<3;i++) byId(`floor${i+1}`).setAttribute('aria-pressed',mode!=='aerial'&&i===level?'true':'false');
    byId('crossSide').hidden=level===0 || mode==='aerial';
    byId('mapFloor').textContent=mode==='aerial'?'两排店面 · 三层':active?'1 层 · 店内':`${level+1} 层 · ${level===0&&!onStair?entrancePlace??'中央步行街':place}`;
    roomTools.hidden=!active;
    roomMenu.hidden=!active?.room.boards.some(board=>board.kind==='menu');
  }

  function nearestLevel() {
    return levelHeights.reduce((closest,height,index)=>Math.abs(height-player.foot)<Math.abs(levelHeights[closest]-player.foot)?index:closest,0);
  }

  function insideShop() {
    if(mode==='aerial'||nearestLevel()!==0) return null;
    return modeledRooms.find(({room})=>(player.z-room.facadeZ)*room.inward>.15&&roomAllows(room,player.x,player.z))??null;
  }

  function roomAllows(room,x,z) {
    const depth=(z-room.facadeZ)*room.inward;
    const total=(room.backZ-room.facadeZ)*room.inward;
    const reach=.17;
    if(depth<-.34||depth>total-reach||x<room.minX+reach||x>room.maxX-reach) return false;
    if(depth<.24&&(x<room.doorMinX+reach||x>room.doorMaxX-reach)) return false;
    return !room.obstacles.some(box=>x>box.minX-reach&&x<box.maxX+reach&&z>box.minZ-reach&&z<box.maxZ+reach);
  }

  function entranceZ(entrance,z) {
    return entrance.axis==='x'||entrance.side==='south'?z:streetWidth-z;
  }

  function entranceProgress(entrance,x,z) {
    return entrance.axis==='x'?x:entranceZ(entrance,z);
  }

  function atEntrance(entrance,x,z) {
    if(onEntranceRoad(entrance,x,z)) return true;
    if(entrance.axis==='x') return Math.abs(x-entrance.approachX)<=.9&&Math.abs(z-entrance.approachZ)<=2;
    const depth=entranceZ(entrance,z);
    return depth>=entrance.outer&&depth<=Math.max(entrance.viewDepth??4.6,entrance.outer+.5)+.25&&
      Math.abs(x-(entrance.approachX??entrance.x))<=entrance.width/2;
  }

  function onEntranceRoad(entrance,x,worldZ,clearance=0) {
    const z=entranceZ(entrance,worldZ);
    const contains=(px,pz)=>entrance.roads.some(({minX,maxX,minZ,maxZ})=>px>=minX&&px<=maxX&&pz>=minZ&&pz<=maxZ);
    if(clearance===0) return contains(x,z);
    return contains(x-clearance,z)&&contains(x+clearance,z)&&contains(x,z-clearance)&&contains(x,z+clearance);
  }

  function atEntranceBarrier(entrance,x,z) {
    const barrier=entrance.barrier;
    if(!barrier) return false;
    const axial=entrance.axis==='x';
    const cross=axial?z:x;
    const [lo,hi]=axial?[barrier.minZ,barrier.maxZ]:[barrier.minX,barrier.maxX];
    const blockedAt=axial?barrier.x:barrier.z;
    return Math.abs(entranceProgress(entrance,x,z)-blockedAt)<=.19&&cross>lo-.15&&cross<hi+.15;
  }

  function walkHeight(x,z) {
    const possible=[];
    const side=z<streetMid?'south':'north';
    const bounds=storefrontRuns[side];
    const closeToFacade=Math.min(z,streetWidth-z);
    const inPlanter=planterXz.some(([px,pz,w])=>Math.abs(x-px)<w*.5+.14 && Math.abs(z-pz)<.86);
    const canUseEntrance=entranceRoutes.some(entry=>onEntranceRoad(entry,x,z,.14));
    const atClosedBarrier=entranceRoutes.some(entry=>atEntranceBarrier(entry,x,z));
    const stair=stairways.find(entry=>entry.side===side&&Math.abs(x-entry.x)<entry.width*.5);
    const behindArcade=stair&&closeToFacade<balconyBounds.inner;
    if(x>=bounds.start+.21 && x<=bounds.end-.21 && closeToFacade>=balconyBounds.inner+.046 && closeToFacade<=balconyBounds.outer) {
      possible.push(levelHeights[1],levelHeights[2]);
    }
    if(stair) {
      const inFootprint=({x0,x1,z0,z1})=>x>=Math.min(x0,x1)-.041&&x<=Math.max(x0,x1)+.041&&closeToFacade>=z0+.084&&closeToFacade<=z1-.084;
      for(const landing of stair.landings) {
        if(inFootprint(landing)) possible.push(landing.height);
      }
      for(const flight of stair.flights) {
        if(!inFootprint(flight)) continue;
        const t=clamp((x-flight.x0)/(flight.x1-flight.x0),0,1);
        possible.push(flight.y0+(flight.y1-flight.y0)*t);
      }
    }
    const plaza=x<start+5||x>end-5;
    const inFrontOfStorefront=closeToFacade>=(storefrontOffsets[0]??0)+.13;
    const frontRoom=modeledRooms.find(({room})=>room.side===(z<streetMid?'left':'right')&&x>=room.minX&&x<=room.maxX)?.room;
    const exterior=frontRoom?(z-frontRoom.facadeZ)*frontRoom.inward<=-.16:
      (plaza||inFrontOfStorefront)&&z>=groundBounds.minZ&&z<=groundBounds.maxZ;
    const furnishing=closeToFacade<2.05&&outdoorBlocks.some(box=>x>box.minX-.105&&x<box.maxX+.105&&z>box.minZ-.105&&z<box.maxZ+.105);
    const lamp=lampLocations.some(([a,b])=>(x-a)**2+(z-b)**2<.055);
    if(!atClosedBarrier&&(canUseEntrance||!lamp&&!furnishing&&!inPlanter&&!behindArcade&&exterior&&x>=start-1.6&&x<=end+2.2)) possible.push(floor);
    if(!atClosedBarrier&&frontRoom&&roomAllows(frontRoom,x,z)) possible.push(frontRoom.floorY);
    const reachable=possible.filter(height=>Math.abs(height-player.foot)<=.245);
    return reachable.length?Math.max(...reachable):null;
  }

  function jumpToLevel(level,differentSide=false) {
    const left=(player.z<=streetMid)!==differentSide;
    const deckZ=(balconyBounds.inner+balconyBounds.outer)/2;
    player.foot=levelHeights[level];
    if(level===0) player.z=streetMid;
    else {
      const bounds=storefrontRuns[left?'south':'north'];
      player.x=clamp(player.x,bounds.start+.7,bounds.end-.7);
      player.z=left?deckZ:streetWidth-deckZ;
    }
    player.pitch=level===0?.087:-.09;
    player.yaw=level===0?0:left?.34:-.34;
    switchMode('walk');
  }

  stairPicker.addEventListener('change',()=>{
    const stair=stairways.find(entry=>entry.key===stairPicker.value);
    if(!stair) return;
    const level=mode==='aerial'?0:nearestLevel();
    const left=stair.side==='south';
    const hall=(balconyBounds.inner+balconyBounds.outer)/2;
    const offset=level===0?5.35:hall;
    Object.assign(player,{x:stair.entryX,z:left?offset:streetWidth-offset,foot:levelHeights[level],yaw:(left?-1:1)*Math.PI/2,pitch:level===0?.21:.07});
    closeCatalog();
    switchMode('walk');
    canvas.focus({preventScroll:true});
    stairPicker.value='';
  });

  entrancePicker.addEventListener('change',()=>{
    const entrance=entranceRoutes.find(entry=>entry.id===entrancePicker.value);
    if(!entrance) return;
    if(entrance.axis==='x') {
      Object.assign(player,{x:entrance.approachX,z:entrance.approachZ,yaw:Math.PI});
    } else {
      const front=entrance.roads.reduce((nearest,road)=>road.maxZ>nearest.maxZ?road:nearest);
      const offset=Math.max(entrance.viewDepth??4.6,front.maxZ+.5);
      Object.assign(player,{
        x:entrance.approachX??(front.minX+front.maxX)/2,
        z:entranceZ(entrance,offset),yaw:(entrance.side==='south'?-1:1)*Math.PI/2,
      });
    }
    Object.assign(player,{foot:floor,pitch:.02});
    closeCatalog();
    switchMode('walk');
    canvas.focus({preventScroll:true});
    entrancePicker.value='';
  });

  function advance(dt) {
    if(mode==='tour') {
      const bounds=storefrontRuns[player.z<streetMid?'south':'north'];
      const a=tourLevel===0?start:bounds.start+.25;
      const b=tourLevel===0?end:bounds.end-.25;
      player.x=Math.min(b,player.x+dt*3.15);
      const progress=(player.x-a)/(b-a);
      const turn=.40*Math.sin(progress*Math.PI*5)*Math.sin(Math.PI*progress);
      player.yaw=tourLevel===0?turn:turn+(player.z<streetMid?.39:-.39);
      player.pitch=tourLevel===0?.052:-.12;
      if(player.x>=b) switchMode('walk');
      return true;
    }
    if(mode!=='walk' || !keys.size) return false;
    const along=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'));
    const crosswise=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
    if(!along && !crosswise) return false;
    const inside=insideShop();
    const speed=(inside?1.42:keys.has('ShiftLeft')||keys.has('ShiftRight')?5.25:2.65)*dt/Math.hypot(along,crosswise);
    const x=player.x+speed*(along*Math.cos(player.yaw)-crosswise*Math.sin(player.yaw));
    const z=player.z+speed*(along*Math.sin(player.yaw)+crosswise*Math.cos(player.yaw));
    const xHeight=walkHeight(x,player.z);
    if(xHeight!==null) {player.x=x;player.foot=xHeight;}
    const zHeight=walkHeight(player.x,z);
    if(zHeight!==null) {player.z=z;player.foot=zHeight;}
    return true;
  }

  byId('walk').addEventListener('click',()=>switchMode('walk'));
  byId('night').addEventListener('click',()=>{
    evening=!evening;
    byId('night').setAttribute('aria-pressed',String(evening));
    document.body.classList.toggle('evening',evening);
    dirty=true;
  });
  byId('toggleNames').addEventListener('click',()=>{
    showPins=!showPins;
    byId('toggleNames').setAttribute('aria-pressed',String(showPins));
    dirty=true;
  });
  byId('tour').addEventListener('click',()=>{
    if(mode==='tour') {switchMode('walk');return;}
    tourLevel=nearestLevel();
    jumpToLevel(tourLevel);
    const bounds=storefrontRuns[player.z<streetMid?'south':'north'];
    const a=tourLevel===0?start:bounds.start+.25;
    const b=tourLevel===0?end:bounds.end-.25;
    if(player.x<a || player.x>b-2) player.x=a;
    switchMode('tour');
  });
  byId('aerial').addEventListener('click',()=>switchMode('aerial'));
  byId('reset').addEventListener('click',()=>{
    Object.assign(player,{x:start,z:streetMid,foot:floor,yaw:0,pitch:.087});
    switchMode('walk');
  });
  for(let i=0;i<3;i++) byId(`floor${i+1}`).addEventListener('click',()=>jumpToLevel(i));
  byId('crossSide').addEventListener('click',()=>jumpToLevel(nearestLevel(),true));
  window.addEventListener('keydown',event=>{
    if(!movementKeys.includes(event.code) || event.ctrlKey || event.metaKey || event.altKey) return;
    if(photoDialog.open) return;
    if(event.target instanceof HTMLElement && (shopPane.contains(event.target)||event.target.isContentEditable||event.target instanceof HTMLSelectElement)) return;
    if(mode==='aerial') return;
    if(mode==='tour') switchMode('walk');
    event.preventDefault();
    keys.add(event.code);
  });
  window.addEventListener('keyup',event=>keys.delete(event.code));
  window.addEventListener('blur',()=>keys.clear());
  document.addEventListener('visibilitychange',()=>{if(document.hidden) keys.clear();});

  let pointer=null;
  canvas.addEventListener('pointerdown',event=>{
    if(pointer || event.button!==0) return;
    if(mode==='tour') switchMode('walk');
    canvas.focus({preventScroll:true});
    canvas.setPointerCapture(event.pointerId);
    pointer={id:event.pointerId,x:event.clientX,y:event.clientY,dragged:false,distance:0};
  });
  canvas.addEventListener('pointermove',event=>{
    if(pointer?.id!==event.pointerId) return;
    const dx=event.clientX-pointer.x,dy=event.clientY-pointer.y;
    pointer.x=event.clientX;
    pointer.y=event.clientY;
    pointer.distance+=Math.hypot(dx,dy);
    if(pointer.distance<5 && !pointer.dragged) return;
    pointer.dragged=true;
    if(mode==='aerial') {
      orbit.angle=(orbit.angle-dx*.007)%fullTurn;
      orbit.elevation=clamp(orbit.elevation+dy*.007,.28,1.50);
    } else {
      player.yaw=(player.yaw+dx*.0043)%fullTurn;
      player.pitch=clamp(player.pitch-dy*.0043,-1.10,1.19);
    }
    dirty=true;
  });
  canvas.addEventListener('pointerup',event=>{
    if(pointer?.id===event.pointerId && !pointer.dragged) pickShop(event.clientX,event.clientY);
  });
  canvas.addEventListener('lostpointercapture',()=>{pointer=null;});
  canvas.addEventListener('wheel',event=>{
    if(mode!=='aerial') return;
    event.preventDefault();
    orbit.range=clamp(orbit.range*Math.exp(event.deltaY*.0011),47,175);
    dirty=true;
  },{passive:false});
  for(const control of byId('pad').querySelectorAll('button')) {
    control.addEventListener('pointerdown',event=>{
      event.preventDefault();
      if(mode!=='walk') switchMode('walk');
      control.setPointerCapture(event.pointerId);
      keys.add(control.dataset.key);
    });
    control.addEventListener('lostpointercapture',()=>keys.delete(control.dataset.key));
  }

  function drawMap() {
    if(!map) return;
    map.clearRect(0,0,420,138);
    map.fillStyle='#dfe4d6';map.fillRect(7,13,406,112);
    map.fillStyle='#f6efde';map.fillRect(7,45,406,48);
    const mapScale=390/(end-start);
    const mapX=worldX=>15+(worldX-start)*mapScale;
    const mapY=worldZ=>69+(worldZ-streetMid)*3.25;
    for(const [side,y,color] of [['south',16,'#a6997d'],['north',94,'#7c9590']]) {
      for(const module of storefrontModules[side]??[]) {
        if(module.type==='passage') continue;
        map.fillStyle=module.type==='stair'?'#bb853f':color;
        map.fillRect(mapX(module.x-module.width/2)+.7,y,module.width*mapScale-1.4,28);
      }
    }
    const level=nearestLevel();
    if(level>0 && mode!=='aerial') {
      map.fillStyle='#a5b6a3';
      map.fillRect(33,44,355,8);map.fillRect(33,87,355,8);
    }
    if(level===0||mode==='aerial') {
      for(const entrance of entranceRoutes) {
        const localY=depth=>clamp(mapY(entranceZ(entrance,depth)),7,131);
        map.fillStyle='#497756';
        for(const {minX,maxX,minZ,maxZ} of entrance.roads) {
          const top=Math.min(localY(minZ),localY(maxZ)), bottom=Math.max(localY(minZ),localY(maxZ));
          const left=clamp(mapX(minX),5,413), right=clamp(mapX(maxX),7,415);
          map.fillRect(left,top,Math.max(5,right-left),Math.max(3,bottom-top));
        }
      }
    }
    if(selectedShop?.location&&(mode==='aerial'||level===selectedShop.location.floorIndex)) {
      const position=selectedShop.location;
      const x=mapX(position.x);
      map.fillStyle='#af7d3b';map.strokeStyle='#fdf5db';map.lineWidth=2.5;
      map.beginPath();map.arc(x,position.side==='left'?36:104,6,0,fullTurn);map.fill();map.stroke();
    }
    if(mode!=='aerial') {
      const x=clamp(mapX(player.x),10,410);
      const y=clamp(mapY(player.z),10,128);
      map.save();map.translate(x,y);map.rotate(player.yaw);
      map.fillStyle='#a34a39';map.strokeStyle='#fff7e6';map.lineWidth=2.6;
      map.beginPath();map.moveTo(12,0);map.lineTo(-8,8);map.lineTo(-4,0);map.lineTo(-8,-8);map.closePath();map.fill();map.stroke();map.restore();
    }
  }

  function look(eye,target) {
    const f=unit(sub(target,eye));
    const r=unit(cross(f,[0,1,0]));
    const u=cross(r,f);
    return {eye,r,u,f,matrix:[r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-dot(r,eye),-dot(u,eye),dot(f,eye),1]};
  }

  function multiply(a,b) {
    const out=new Float32Array(16);
    for(let row=0;row<4;row++) for(let col=0;col<4;col++) {
      for(let i=0;i<4;i++) out[col*4+row]+=a[i*4+row]*b[col*4+i];
    }
    return out;
  }

  function camera(aspect) {
    if(mode!=='aerial') {
      const eye=[player.x,player.foot+1.67,player.z];
      const forward=[Math.cos(player.yaw)*Math.cos(player.pitch),Math.sin(player.pitch),Math.sin(player.yaw)*Math.cos(player.pitch)];
      return look(eye,eye.map((value,i)=>value+forward[i]));
    }
    const distance=orbit.range*Math.max(1,1.48/aspect);
    const d=distance*Math.cos(orbit.elevation);
    const eye=[d*Math.sin(orbit.angle),distance*Math.sin(orbit.elevation)+3,d*Math.cos(orbit.angle)+7];
    return look(eye,[0,2,7]);
  }

  async function loadGeometry() {
    const response=await fetch('./scene.bin');
    if(!response.ok||!response.body) throw Error('无法加载场景模型');
    const bytes=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const header=new DataView(bytes);
    const vertexBytes=Math.ceil(header.getUint32(0,true)*14/4)*4;
    const indexCount=header.getUint32(4,true);
    if(bytes.byteLength!==8+vertexBytes+indexCount*4 || indexCount%3) throw Error('Geometry size mismatch');
    return {vertices:new Uint8Array(bytes,8,vertexBytes),indices:new Uint32Array(bytes,8+vertexBytes,indexCount)};
  }

  // x/z map of real fixture footprints and lamp positions. Two channels keep the
  // floor contact shading and the warm light independent of the sun shadow map.
  function bakeFloor(gl){
    const canvas=document.createElement('canvas');
    canvas.width=2048; canvas.height=1024;
    const ctx=canvas.getContext('2d');
    ctx.setTransform(12.8,0,0,12.8,1024,409.6);
    ctx.fillStyle='black';ctx.fillRect(-80,-32,160,80);
    function falloff(x,z,rx,rz,color){
      ctx.save();ctx.translate(x,z);ctx.scale(rx,rz);
      const g=ctx.createRadialGradient(0,0,0,0,0,1);
      g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
    }
    ctx.globalCompositeOperation='lighter';
    for(const {room:r} of modeledRooms){
      const w=r.maxX-r.minX, mid=(r.facadeZ+r.backZ)/2;
      ctx.fillStyle='rgb(0 0 255)';
      ctx.fillRect(r.minX,Math.min(r.facadeZ,r.backZ),w,Math.abs(r.facadeZ-r.backZ));
      for(const box of [...r.obstacles,...r.patio]){
        falloff((box.minX+box.maxX)/2,(box.minZ+box.maxZ)/2,(box.maxX-box.minX)*.80+.31,(box.maxZ-box.minZ)*.79+.32,'rgba(230,0,0,.82)');
      }
      for(const edge of [r.minX,r.maxX]){
        falloff(edge,mid,.51,9,'rgb(176 0 0)');
        for(const d of [2.7,5.14]) falloff(r.x+(edge-r.x)*.62,r.facadeZ+r.inward*d,1.4,1.75,'rgb(0 105 0)');
      }
      falloff(r.x,r.backZ,w,.80,'rgb(185 0 0)');
      for(const d of [1.19,3.87,6.69,8.14])falloff(r.x,r.facadeZ+r.inward*d,w*.73,2.46,'rgb(0 208 0)');
      falloff(r.x,r.facadeZ-r.inward*1.74,w*.73,4.19,'rgb(0 225 0)');
      falloff(r.x,r.facadeZ-r.inward*3.82,w*.59,2.55,'rgb(0 116 0)');
    }
    for(const [x,z] of lampLocations){
      falloff(x,z,6.5,6.5,'rgb(0 245 0)');
      falloff(x,z,.48,.48,'red');
    }
    for(const [x,z,w] of planterXz)falloff(x,z,w*.81,1.49,'red');
    for(const stair of stairways)falloff(stair.x,stair.side==='north'?16:-2,4.2,5.8,'rgb(0 160 0)');
    const texture=gl.createTexture();
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas);
    for(const p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);
    for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
    gl.activeTexture(gl.TEXTURE0);
  }

  function renderer(gl,geometry) {
    function shader(type,code) {
      const id=gl.createShader(type);
      gl.shaderSource(id,code);
      gl.compileShader(id);
      if(!gl.getShaderParameter(id,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(id));
      return id;
    }
    function program(vertex,fragment) {
      const id=gl.createProgram();
      const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment);
      gl.attachShader(id,vs);gl.attachShader(id,fs);gl.linkProgram(id);
      gl.deleteShader(vs);gl.deleteShader(fs);
      if(!gl.getProgramParameter(id,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(id));
      return id;
    }
    const mesh=program(`#version 300 es
      layout(location=0) in vec3 position;
      layout(location=1) in vec3 normal;
      layout(location=2) in vec3 color;
      layout(location=3) in float kind;
      uniform mat4 clip, sunClip;
      flat out int material;
      out vec3 n, pigment, world;
      out vec4 shadowPoint;
      out float sceneDepth;
      void main(){
        world=position*.01;
        material=int(kind+.5);
        n=normal;
        pigment=color;
        gl_Position=clip*vec4(world,1.);
        sceneDepth=gl_Position.w;
        shadowPoint=sunClip*vec4(world,1.);
      }`, `#version 300 es
      precision highp float;
      in vec3 n, pigment, world;
      flat in int material;
      in vec4 shadowPoint;
      in float sceneDepth;
      uniform sampler2D shadowMap, floorMap;
      uniform vec3 sunlight, eye;
      uniform float night;
      out vec4 pixel;
      float hash(vec2 p){
        vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float grainField(vec2 p){
        vec2 a=floor(p),b=fract(p);
        b=b*b*(3.-2.*b);
        return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+vec2(1)),b.x),b.y);
      }
      float exposure(float angle){
        vec3 uv=shadowPoint.xyz/shadowPoint.w*.5+.5;
        if(uv.x<.003||uv.y<.003||uv.x>.997||uv.y>.997) return 1.;
        float bias=mix(.00155,.00084,angle);
        float light=0.;
        for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){
          vec2 stepUV=vec2(float(x),float(y))*1.13/2048.;
          light+=step(uv.z-bias,texture(shadowMap,uv.xy+stepUV).r);
        }
        return light/9.;
      }
      void main(){
        vec3 surface=normalize(gl_FrontFacing?n:-n);
        float facing=max(0.,dot(surface,sunlight));
        float diffuse=night>.5||facing<.01?0.:exposure(facing)*facing;
        float sky=.54+max(surface.y,0.)*.21-max(-surface.y,0.)*.10;
        vec3 base=pow(pigment,vec3(2.2));
        vec3 viewRay=normalize(world-eye);
        vec2 uv=abs(surface.y)>.64?world.xz:vec2(abs(surface.x)>.67?world.z:world.x,world.y);
        float fade=1.-smoothstep(9.,39.,sceneDepth);
        float detail=1.;
        if(material==2||material==6){
          vec2 slot=uv/(material==2?vec2(.295,.089):vec2(.37,.195));
          slot.x+=mod(floor(slot.y),2.)*.5;
          vec2 dist=abs(fract(slot)-.5);
          vec2 width=max(fwidth(slot),vec2(.004));
          vec2 edge=smoothstep(vec2(.485,.454)-width*.5,vec2(.485,.454)+width*.5,dist);
          float grout=max(edge.x,edge.y);
          float brick=hash(floor(slot));
          detail=mix(1.,material==2?(.81+.34*brick+.34*grout):(.985+.027*brick-.17*grout),fade);
        }else if(material==4){
          float g=grainField(uv*vec2(2.6,58.)+vec2(0.,sin(uv.x*6.)));
          detail=1.+fade*(g-.5)*.36;
        }else if(material==7){
          float patina=grainField(uv*8.)*.13+grainField(uv*61.)*.12;
          detail=.87+patina;
        }else if(material==9){
          detail=1.+fade*(.05*sin(uv.x*29.+uv.y*2.)+.066*grainField(uv*vec2(14.,2.)));
        }
        vec3 baked=texture(floorMap,(world.xz+vec2(80.,32.))/vec2(160.,80.)).rgb;
        float contact=1.-baked.r*.66*(1.-smoothstep(.15,.80,world.y));
        float interior=baked.b*(1.-smoothstep(3.96,4.32,world.y));
        float levelMask=1.-smoothstep(3.89,5.58,world.y);
        float arcLight=baked.g*levelMask;
        vec3 ambient=mix(vec3(.90,.98,1.13),vec3(.098,.155,.31),night)*sky;
        ambient=mix(ambient,vec3(.61,.533,.414)*(1.-night*.44),interior);
        vec3 light=vec3(1.03,.89,.71)*diffuse+ambient;
        light+=vec3(1.20,.805,.465)*arcLight*(.22+night*.63+interior*.25);
        float wallDistance=abs(world.z-7.);
        float upper=smoothstep(4.2,4.65,world.y)*(1.-smoothstep(11.,11.45,world.y));
        float band=mod(world.y-4.54,3.40);
        float warmth=smoothstep(7.0,8.4,wallDistance)*(1.-smoothstep(9.4,10.4,wallDistance));
        light+=night*vec3(.88,.51,.22)*upper*warmth*(.14+.53*smoothstep(.2,3.3,band));
        vec3 linear=base*light*detail*contact*(.978+.044*hash(gl_FragCoord.xy));
        float alpha=1.;
        if(material==1)linear=vec3(1.52,1.255,.82);
        if(material==3||material==5){
          vec3 reflectDir=reflect(viewRay,surface);
          float rim=pow(1.-abs(dot(surface,viewRay)),3.);
          float gradient=smoothstep(-.65,.69,reflectDir.y);
          vec3 skyColor=mix(vec3(.16,.21,.24),vec3(.52,.78,.96),gradient);
          if(material==5){
            linear=mix(skyColor,vec3(.105,.138,.225),night);
            alpha=.125+rim*.45;
          }else{
            float lit=step(.51,hash(vec2(floor(world.x/2.1),floor(world.y/3.4))));
            vec3 glass=skyColor*(.17+rim*.49+gradient*.21);
            vec3 windowLight=mix(vec3(.009,.027,.06),vec3(.98,.59,.242)*(.24+.53*gradient),lit);
            linear=mix(linear,mix(glass,windowLight,night),world.y>4.45?.82:.27);
          }
        }
        if(material==8||material==7){
          float shine=pow(max(0.,dot(reflect(-sunlight,surface),-viewRay)),material==8?24.:56.);
          linear+=vec3(1.,.87,.64)*shine*diffuse*(material==8?.73:.12);
        }
        vec3 haze=mix(vec3(.78,.875,.927),vec3(.115,.171,.302),night);
        float fog=smoothstep(22.,158.,sceneDepth)*.53;
        pixel=vec4(mix(pow(max(linear,vec3(.001)),vec3(1./2.2)),haze,fog),alpha);
      }`);
    const sky=program(`#version 300 es
      out vec2 uv;
      void main(){
        uv=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
        gl_Position=vec4(uv,.999999,1.);
      }`, `#version 300 es
      precision highp float;
      uniform vec3 forward,right,up;
      uniform vec2 spread;
      uniform float night;
      in vec2 uv;
      out vec4 pixel;
      float skyHash(vec2 p){
        vec3 s=fract(p.xyx*.1031);
        s+=dot(s,s.yzx+33.33);
        return fract((s.x+s.y)*s.z);
      }
      float noiseField(vec2 p){
        vec2 a=floor(p),b=fract(p);
        b=b*b*(3.-2.*b);
        return mix(mix(skyHash(a),skyHash(a+vec2(1,0)),b.x),mix(skyHash(a+vec2(0,1)),skyHash(a+vec2(1)),b.x),b.y);
      }
      void main(){
        vec3 ray=normalize(forward+right*uv.x*spread.x+up*uv.y*spread.y);
        float height=max(ray.y,0.);
        vec3 color=mix(mix(vec3(.93,.955,.96),vec3(.213,.57,.874),pow(height,.48)),
          mix(vec3(.40,.344,.477),vec3(.032,.082,.211),pow(height,.4)),night);
        vec2 p=ray.xz/(height+.11)*2.55;
        float density=noiseField(p)*.55+noiseField(p*2.05)*.24+noiseField(p*4.1)*.14+noiseField(p*8.4)*.07;
        float clouds=smoothstep(.51,.75,density)*smoothstep(.035,.26,height);
        pixel=vec4(mix(color,mix(vec3(1.,.997,.975),vec3(.29,.345,.515),night),clouds*.85),1.);
      }`);
    const shadowProgram=program(`#version 300 es
      layout(location=0) in vec3 position;
      uniform mat4 sunClip;
      void main(){gl_Position=sunClip*vec4(position*.01,1.);}`,`#version 300 es
      precision mediump float;
      void main(){}`);
    const panelProgram=program(`#version 300 es
      layout(location=0) in vec3 point;
      layout(location=1) in vec2 photoUv;
      uniform mat4 clip;
      out vec2 uv;
      out float depth;
      void main(){
        gl_Position=clip*vec4(point,1.);
        uv=photoUv;
        depth=gl_Position.w;
      }`, `#version 300 es
      precision highp float;
      in vec2 uv;
      in float depth;
      uniform sampler2D photo;
      out vec4 pixel;
      void main(){
        vec3 image=texture(photo,uv).rgb;
        pixel=vec4(mix(image,vec3(.74,.81,.80),smoothstep(38.,196.,depth)*.38),1.);
      }`);

    const vertices=gl.createBuffer();
    const indices=gl.createBuffer();
    const vao=gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER,vertices);
    gl.bufferData(gl.ARRAY_BUFFER,geometry.vertices,gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,geometry.indices,gl.STATIC_DRAW);
    for(const [index,type,normalized,offset] of [[0,gl.SHORT,false,0],[1,gl.BYTE,true,6],[2,gl.UNSIGNED_BYTE,true,9]]) {
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index,3,type,normalized,14,offset);
    }
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3,1,gl.UNSIGNED_BYTE,false,14,12);
    bakeFloor(gl);

    const texture=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,drawSize,drawSize,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    const depthFB=gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER,depthFB);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,texture,0);
    gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) throw Error('Shadow buffer incomplete');
    const lightTarget=[0,0,7];
    const lightView=look(lightTarget.map((a,i)=>a+sun[i]*95),lightTarget);
    const lightProjection=[1/69,0,0,0,0,1/56,0,0,0,0,-2/164,0,0,0,-(169+5)/164,1];
    const lightClip=multiply(lightProjection,lightView.matrix);

    gl.viewport(0,0,drawSize,drawSize);
    gl.enable(gl.DEPTH_TEST);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.useProgram(shadowProgram);
    gl.uniformMatrix4fv(gl.getUniformLocation(shadowProgram,'sunClip'),false,lightClip);
    gl.drawElements(gl.TRIANGLES,batches.find(b=>b.glass)?.first??geometry.indices.length,gl.UNSIGNED_INT,0);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.useProgram(mesh);
    gl.uniformMatrix4fv(gl.getUniformLocation(mesh,'sunClip'),false,lightClip);
    gl.uniform3fv(gl.getUniformLocation(mesh,'sunlight'),sun);
    gl.uniform1i(gl.getUniformLocation(mesh,'shadowMap'),0);
    gl.uniform1i(gl.getUniformLocation(mesh,'floorMap'),1);
    const meshNight=gl.getUniformLocation(mesh,'night'),skyNight=gl.getUniformLocation(sky,'night'),eyePos=gl.getUniformLocation(mesh,'eye');
    const worldClip=gl.getUniformLocation(mesh,'clip');
    const skyInputs=Object.fromEntries(['forward','right','up','spread'].map(name=>[name,gl.getUniformLocation(sky,name)]));
    const empty=gl.createVertexArray();

    const panels=[];
    const panelVertices=[];
    const texCoordinates=[[0,0],[1,0],[1,1],[0,1]];
    for(const {shop,board} of displayBoards) {
      const center=board.corners[0].map((value,i)=>(value+board.corners[2][i])/2);
      const normal=unit(cross(sub(board.corners[1],board.corners[0]),sub(board.corners[3],board.corners[0])));
      panels.push({shop,board,center,normal,start:panelVertices.length/5});
      for(const i of [0,1,2,0,2,3]) panelVertices.push(...board.corners[i],...texCoordinates[i]);
    }
    const panelVertexArray=gl.createVertexArray();
    gl.bindVertexArray(panelVertexArray);
    const panelBuffer=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,panelBuffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(panelVertices),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);
    gl.useProgram(panelProgram);
    gl.uniform1i(gl.getUniformLocation(panelProgram,'photo'),0);
    const panelClip=gl.getUniformLocation(panelProgram,'clip');
    const panelTextures=new Map();
    const textureFailures=new Set();
    const loadingTextures=new Set();
    const textureSize=Math.min(2048,gl.getParameter(gl.MAX_TEXTURE_SIZE));
    const anisotropy=gl.getExtension('EXT_texture_filter_anisotropic');

    function requestPanelTexture(asset) {
      if(loadingTextures.size>=6||loadingTextures.has(asset)||textureFailures.has(asset)) return;
      const url=openPhotoUrl(asset);
      const image=new Image();
      loadingTextures.add(asset);
      image.onload=()=>{
        const result=gl.createTexture();
        try {
          const scale=Math.min(1,textureSize/Math.max(image.naturalWidth,image.naturalHeight));
          let pixels=image;
          if(scale<1) {
            pixels=document.createElement('canvas');
            pixels.width=Math.floor(image.naturalWidth*scale);
            pixels.height=Math.floor(image.naturalHeight*scale);
            pixels.getContext('2d').drawImage(image,0,0,pixels.width,pixels.height);
          }
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D,result);
          gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
          if(anisotropy) gl.texParameterf(gl.TEXTURE_2D,anisotropy.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(anisotropy.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
          gl.generateMipmap(gl.TEXTURE_2D);
          panelTextures.set(asset,result);
        } catch(error) {
          gl.deleteTexture(result);
          textureFailures.add(asset);
          console.warn('Photo panel could not load',asset,error);
        } finally {
          loadingTextures.delete(asset);
          dirty=true;
        }
      };
      image.onerror=()=>{
        loadingTextures.delete(asset);
        textureFailures.add(asset);
        dirty=true;
      };
      image.src=url;
    }

    function drawPanels(view,clip,aspect,spread) {
      const active=insideShop();
      const visible=[];
      for(const panel of panels) {
        const offset=sub(panel.center,view.eye);
        const depth=dot(offset,view.f);
        const menu=panel.board.kind==='menu'&&panel.board.label!=='门前价目牌';
        const facingDoor=menu&&Math.abs(view.eye[0]-panel.shop.room.x)<3.4&&Math.abs(view.f[2])>.67;
        if(depth<.035||depth>(menu?(facingDoor?22:13):61)||menu&&active&&active!==panel.shop) continue;
        if(dot(offset,panel.normal)<.03) continue;
        if(Math.abs(dot(offset,view.r))>depth*spread*aspect+2.8||Math.abs(dot(offset,view.u))>depth*spread+1.7) continue;
        visible.push({panel,depth});
      }
      visible.sort((a,b)=>a.depth-b.depth);
      const activeAssets=new Set();
      gl.useProgram(panelProgram);
      gl.bindVertexArray(panelVertexArray);
      gl.uniformMatrix4fv(panelClip,false,clip);
      for(const {panel} of visible.slice(0,21)) {
        const asset=panel.board.asset;
        activeAssets.add(asset);
        const image=panelTextures.get(asset);
        if(!image) {
          requestPanelTexture(asset);
          continue;
        }
        panelTextures.delete(asset);
        panelTextures.set(asset,image);
        gl.bindTexture(gl.TEXTURE_2D,image);
        gl.drawArrays(gl.TRIANGLES,panel.start,6);
      }
      for(const [asset,image] of panelTextures) {
        if(panelTextures.size<=34) break;
        if(activeAssets.has(asset)) continue;
        gl.deleteTexture(image);
        panelTextures.delete(asset);
      }
    }

    return (width,height) => {
      const aspect=width/height;
      const view=camera(aspect);
      const vertical=cameraSpread(aspect);
      const near=.085, far=315;
      const proj=[1/(aspect*vertical),0,0,0,0,1/vertical,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0];
      gl.viewport(0,0,width,height);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.disable(gl.DEPTH_TEST);
      gl.useProgram(sky);
      gl.uniform1f(skyNight,evening?1:0);
      gl.bindVertexArray(empty);
      gl.uniform3fv(skyInputs.forward,view.f);
      gl.uniform3fv(skyInputs.right,view.r);
      gl.uniform3fv(skyInputs.up,view.u);
      gl.uniform2f(skyInputs.spread,aspect*vertical,vertical);
      gl.drawArrays(gl.TRIANGLES,0,3);

      gl.enable(gl.DEPTH_TEST);
      gl.useProgram(mesh);
      gl.uniform1f(meshNight,evening?1:0);
      gl.uniform3fv(eyePos,view.eye);
      gl.bindVertexArray(vao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D,texture);
      const clip=multiply(proj,view.matrix);
      gl.uniformMatrix4fv(worldClip,false,clip);
      // Intersect each spatial batch with the five active camera planes. Merge adjacent runs.
      const planes=[view.f];
      for(const axis of [view.r,view.u]) for(const side of [-1,1])
        planes.push(view.f.map((v,i)=>v*vertical*(axis===view.r?aspect:1)+side*axis[i]));
      const glass=[];
      let begin=0,count=0;
      const flush=()=>{if(count)gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,begin*4);count=0;};
      for(const batch of batches) {
        const {center,half,first}=batch;
        const offset=sub(center,view.eye);
        if(planes.some(v=>dot(offset,v)+half[0]*Math.abs(v[0])+half[1]*Math.abs(v[1])+half[2]*Math.abs(v[2])<0)) continue;
        if(batch.glass){glass.push(batch);continue;}
        if(first!==begin+count){flush();begin=first;}
        count+=batch.count;
      }
      flush();
      if(panels.length) drawPanels(view,clip,aspect,vertical);
      if(glass.length){
        gl.useProgram(mesh);gl.bindVertexArray(vao);
        gl.bindTexture(gl.TEXTURE_2D,texture);
        gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
        gl.enable(gl.CULL_FACE);gl.depthMask(false);
        for(const b of glass)gl.drawElements(gl.TRIANGLES,b.count,gl.UNSIGNED_INT,b.first*4);
        gl.depthMask(true);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);
      }
    };
  }

  async function boot() {
    const routeToShop=()=>{
      const reference=new URLSearchParams(location.hash.slice(1)).get('shop');
      const shop=modeledRooms.find(entry=>entry.id===reference);
      if(shop){
        if(photoDialog.open)photoDialog.close();
        shopSearch.value='';
        selectedShop=shop;
        locateShop(shop);
        showShop(shop);
      }
    };
    window.addEventListener('hashchange',routeToShop);
    routeToShop();
    const gl=canvas.getContext('webgl2',{antialias:true,alpha:false,preserveDrawingBuffer:true});
    if(!gl) {
      status.textContent='浏览器未启用 WebGL 2，无法显示场景。可换用支持 WebGL 的 Edge 或 Chrome。';
      return;
    }
    const scene=renderer(gl,await loadGeometry());
    new ResizeObserver(()=>{dirty=true;}).observe(canvas);
    canvas.addEventListener('webglcontextlost',()=>{
      status.hidden=false;
      status.textContent='3D 绘图连接已中断，刷新页面可重新载入模型。';
    });
    let last=performance.now();
    function frame(now) {
      if(gl.isContextLost()) return;
      const dt=Math.min(.052,(now-last)/1000);
      last=now;
      const moved=advance(dt);
      if(dirty || moved) {
        const ratio=Math.min(window.devicePixelRatio||1,1.75);
        const width=Math.max(1,Math.round(canvas.clientWidth*ratio));
        const height=Math.max(1,Math.round(canvas.clientHeight*ratio));
        if(canvas.width!==width || canvas.height!==height){canvas.width=width;canvas.height=height;}
        scene(width,height);
        drawMap();
        drawShopPins();
        updateLabel();
        dirty=false;
        status.hidden=true;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  boot().catch(error=>{
    console.error(error);
    status.textContent='模型加载失败，请在支持 WebGL 2 的新版 Edge 或 Chrome 中重新打开。';
  });
})();
