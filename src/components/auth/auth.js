export const generateToken=(payload)=>{
    const {teachername,id}=payload
    console.log(payload);
    
    return "wjuytfyrfqytdtyuqyu"+ teachername.slice(0,3) +"." + id + "." + Math.round(Math.random()*10000)
}