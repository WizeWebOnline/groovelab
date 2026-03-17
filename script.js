/* =========================
   LISTA DE INSTRUMENTOS
========================= */

const instruments=[
    "kick",
    "snare",
    "hihat",
    "clap",
    "tom1",
    "tom2",
    "surdo",
    "crash"
    ];
    
    
    /* quantidade de passos do sequencer */
    const steps=16;
    
    
    /* elemento HTML onde o sequencer será criado */
    const sequencer=document.getElementById("sequencer");
    
    
    /* armazena os passos ativos */
    let pattern=[];
    
    /* passo atual sendo tocado */
    let currentStep=0;
    
    /* intervalo do playback */
    let interval;
    
    
    /* =========================
       CARREGAR SONS
    ========================= */
    
    const sounds={
    
    kick:new Audio("kick.wav"),
    snare:new Audio("snare.wav"),
    hihat:new Audio("hihat.wav"),
    clap:new Audio("clap.wav"),
    tom1:new Audio("tom1.wav"),
    tom2:new Audio("tom2.wav"),
    surdo:new Audio("surdo.wav"),
    crash:new Audio("crash.wav")
    
    };
    
    
    /* =========================
       CRIAR GRID DO SEQUENCER
    ========================= */
    
    function createGrid(){
    
    instruments.forEach((inst,rowIndex)=>{
    
    pattern[rowIndex]=[];
    
    const row=document.createElement("div");
    
    /* classe da linha */
    row.classList.add("row",inst);
    
    const label=document.createElement("div");
    
    label.classList.add("label");
    
    /* nome do instrumento */
    label.innerText=inst.toUpperCase();
    
    row.appendChild(label);
    
    
    /* criar os 16 passos */
    
    for(let i=0;i<steps;i++){
    
    pattern[rowIndex][i]=false;
    
    const step=document.createElement("div");
    
    step.classList.add("step");
    
    /* clique ativa ou desativa passo */
    
    step.addEventListener("click",()=>{
    
    pattern[rowIndex][i]=!pattern[rowIndex][i];
    
    step.classList.toggle("active");
    
    });
    
    row.appendChild(step);
    
    }
    
    sequencer.appendChild(row);
    
    });
    
    }
    
    /* executa criação do sequencer */
    
    createGrid();
    
    
    /* =========================
       TOCAR PASSOS
    ========================= */
    
    function playStep(){
    
    /* remove destaque anterior */
    
    document.querySelectorAll(".step").forEach(s=>s.classList.remove("playing"));
    
    instruments.forEach((inst,rowIndex)=>{
    
    const row=sequencer.children[rowIndex];
    
    /* seleciona passo atual */
    
    const stepElement=row.children[currentStep+1];
    
    stepElement.classList.add("playing");
    
    /* se passo ativo tocar som */
    
    if(pattern[rowIndex][currentStep]){
    
    const sound=sounds[inst].cloneNode();
    
    sound.play();
    
    }
    
    });
    
    /* ir para próximo passo */
    
    currentStep=(currentStep+1)%steps;
    
    }
    
    
    /* =========================
       BOTÕES
    ========================= */
    
    document.getElementById("play").onclick=()=>{
    
    const bpm=document.getElementById("bpm").value;
    
    /* duração do passo */
    
    const stepDuration=(60000/bpm)/4;
    
    clearInterval(interval);
    
    interval=setInterval(playStep,stepDuration);
    
    };
    
    
    document.getElementById("stop").onclick=()=>{
    
    clearInterval(interval);
    
    };
    
    
    /* voltar passo */
    
    document.getElementById("back").onclick=()=>{
    
    currentStep--;
    
    if(currentStep<0) currentStep=steps-1;
    
    };
    
    
    /* avançar passo */
    
    document.getElementById("forward").onclick=()=>{
    
    currentStep++;
    
    if(currentStep>=steps) currentStep=0;
    
    };
    
    
    /* =========================
       SINCRONIZAR BPM
    ========================= */
    
    const bpmInput=document.getElementById("bpm");
    const bpmSlider=document.getElementById("bpmSlider");
    
    /* slider muda input */
    
    bpmSlider.addEventListener("input",()=>{
    
    bpmInput.value=bpmSlider.value;
    
    });
    
    /* input muda slider */
    
    bpmInput.addEventListener("input",()=>{
    
    bpmSlider.value=bpmInput.value;
    
    });