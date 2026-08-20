In order to run this type the below commands in you terminal :
 "node src/server.js"        [Termial 1]
 -------------------------
 " node src/client.js"       [Terminal 2]


 first find the loopback interface , in Linux :-
 Usually it is  "lo".
 run the command : ip addr


 now run below command  in  [Termial 3] :-

 sudo tcpdump -i lo -nn -S 'tcp port 8080' 
 -------------
 leave that running


 Then run :
node src/server.js , node src/client.js
----
where you already did this but restart the both server.


You should see packetes corresponding to :


 Client                          Server

SYN -------------------------->

       <----------------------- SYN-ACK

ACK -------------------------->


This is real TCP handshake.

This is the approximate path how the things working :


 Your JavaScript
      ↓
Node.js net module
      ↓
libuv
      ↓
Linux socket API
      ↓
Linux kernel TCP stack
      ↓
SYN
      ↓
SYN-ACK
      ↓
ACK
      ↓
ESTABLISHED


You can check the socket itself : 

" ss -tnp " (Run this command in different terminal ).
------------------------------------------------------
You should see somthing similar to :-

ESTAB  0  0  127.0.0.1:49152  127.0.0.1:8080

There is client local endpoint and server endpoint.
------------------------------------------------------

The TCP connection can be identified by :-
the classic 4-tuple.
            source IP
            source port
            destination IP
            destination port



 

 
