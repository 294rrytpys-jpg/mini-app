const elements = [
  {n:1,s:"H",name:"الهيدروجين",m:1.008},
  {n:2,s:"He",name:"الهيليوم",m:4.0026},
  {n:3,s:"Li",name:"الليثيوم",m:6.94},
  {n:4,s:"Be",name:"البيريليوم",m:9.01},
  {n:5,s:"B",name:"البورون",m:10.81},
  {n:6,s:"C",name:"الكربون",m:12.01},
  {n:7,s:"N",name:"النيتروجين",m:14.01},
  {n:8,s:"O",name:"الأكسجين",m:16.00},
  {n:9,s:"F",name:"الفلور",m:19.00},
  {n:10,s:"Ne",name:"النيون",m:20.18},
  // أضف باقي العناصر بنفس النمط
];

const grid = document.getElementById("grid");
const search = document.getElementById("search");

function render(list) {
  grid.innerHTML = "";
  list.forEach(e => {
    const div = document.createElement("div");
    div.className = "element";
    div.innerHTML = `<b>${e.s}</b><br>${e.n}`;
    div.onclick = () => alert(
      `الاسم: ${e.name}\nالعدد الذري: ${e.n}\nالكتلة الذرية: ${e.m}`
    );
    grid.appendChild(div);
  });
}

search.oninput = () => {
  const v = search.value.toLowerCase();
  render(elements.filter(e =>
    e.name.toLowerCase().includes(v) ||
    e.s.toLowerCase().includes(v)
  ));
};

render(elements);