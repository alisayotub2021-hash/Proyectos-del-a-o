



const {stagger,utils} = anime 

onduleo()
setInterval(() => {
    onduleo()
}, 2900);

function onduleo() {
    const anim = anime.animate('.copo', {
        y: ["0","900px"],
        x:[utils.random(-500, 500, 1),utils.random(-500, 500, 1)],
        delay:stagger(["0", "2000"],{ from: "random" }),
});
}