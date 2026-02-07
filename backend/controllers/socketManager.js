import {Server} from "socket.io"


let connections={}
let messages={}
let timeOnline={ }



export const connectToSocket=(server)=>{
    const io=new Server(server,{
        cors:{
            origin:"*",
            methods:["GET","POST"],
            allowedHeaders:["*"],
            credentials:true

        }
    });

    io.on("connection",(socket)=>{

        socket.on("join-call",(path)=>{
            if(connections[path]==undefined){
                connections[path]=[]
            }
            connections[path].push(socket.id)
            timeOnline[socket.id]=new Date();

            for(let i=0;i<connections[path].length;i++){
                io.to(connections[path][i]).emit("user-joined",socket.id,connections[path])

            }
            if(messages[path]!=undefined){
                for(let i=0;i<messages[path].length;i++){
                    io.to(socket.id).emit("chat-message",messages[path][i]['data'],messages[path][i]['sender'],messages[path][i]['socket-id-sender'])
                }
            }

        })
        socket.on("signal",(toId,message)=>{
            io.to(toId).emit("signal",socket.id,message);
        })

        socket.on("chat-message",(data,sender)=>{
            let matchingRoom='';
            let isFound=false;

            const roomList=Object.entries(connections)
            for(let i=0;i<roomList.length;i++){
                 let roomName=roomList[i][0];
                 let socketList=roomList[i][1]
                 if(socketList.includes(socket.id)){
                    matchingRoom=roomName
                    isFound=true
                    break;
                 }
            }
            if(isFound){
                if(messages[matchingRoom]==undefined){
                    messages[matchingRoom]=[]
                }
                messages[matchingRoom].push({
                    'sender':sender,
                    'data':data,
                    'sender-id':socket.id
                })
               console.log("message in", matchingRoom, ":", sender, data);

               for(let i=0;i<connections[matchingRoom].length;i++){
                io.to(connections[matchingRoom][i]).emit("chat-message",data,sender,socket.id)

               }
                
            }
           
        })

        socket.on("disconnect",()=>{
            let diffTime=Math.abs(timeOnline[socket.id]-newDate())

            let key;
            for(const [k,v] of JSON.parse(JSON.stringify(Object.entries(connections)))){
                for(let i=0;i<v.length;i++){
                    if(v[i]==socket.id){
                        key=k
                        for(let j=0;j<connections[key].length;j++){
                            io.to(connections[key][a]).emit('user-left',socket.id)
                        }
                        let index=conn
                        ections[key].indexOf(socket.id)
                        connections[key].splice(index,1)

                        if(connections[key].length==0){
                            delete connections[key]
                        }
                    }
                }
                
            }

        })
        

    })
    return io;
}