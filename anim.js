

const {stagger} = anime 

onduleo()
function onduleo() {
    const anim = anime.animate('.box', {
        //x: "50cqh",
       //height:stagger (["-30px","-90px"]),
       //delay:stagger(["1000","2000"]),
        
        height:stagger (["90px","30px"] , { from: "center"}),
        delay:stagger(["2000","1000"], { from: "center"}),

});
}