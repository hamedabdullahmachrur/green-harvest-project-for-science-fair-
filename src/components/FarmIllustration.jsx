export default function FarmIllustration() {
  return (
    <svg viewBox="0 0 480 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[480px]">
      <rect width="480" height="360" rx="24" fill="#E8F5E9"/>
      <circle cx="400" cy="68" r="44" fill="#FBC02D" opacity=".9"/>
      <circle cx="400" cy="68" r="34" fill="#FDD835"/>
      {Array.from({length:8}).map((_,i)=>{const a=(i*45*Math.PI)/180;return <line key={i} x1={400+46*Math.cos(a)} y1={68+46*Math.sin(a)} x2={400+60*Math.cos(a)} y2={68+60*Math.sin(a)} stroke="#FDD835" strokeWidth="3" strokeLinecap="round"/>})}
      <ellipse cx="118" cy="58" rx="52" ry="26" fill="white" opacity=".85"/>
      <ellipse cx="155" cy="50" rx="36" ry="20" fill="white" opacity=".85"/>
      <ellipse cx="84"  cy="66" rx="33" ry="18" fill="white" opacity=".85"/>
      <ellipse cx="278" cy="44" rx="42" ry="20" fill="white" opacity=".7"/>
      <ellipse cx="312" cy="37" rx="30" ry="16" fill="white" opacity=".7"/>
      <rect x="0" y="228" width="480" height="132" fill="#A5D6A7"/>
      <rect x="0" y="258" width="480" height="102" fill="#81C784"/>
      <rect x="318" y="138" width="122" height="102" fill="#D32F2F"/>
      <polygon points="308,140 450,140 380,88" fill="#B71C1C"/>
      <rect x="354" y="188" width="32" height="52" fill="#4E342E"/>
      <rect x="333" y="153" width="26" height="26" fill="#FFEB3B" opacity=".8"/>
      <rect x="394" y="153" width="26" height="26" fill="#FFEB3B" opacity=".8"/>
      <line x1="354" y1="188" x2="386" y2="240" stroke="#3E2723" strokeWidth="2"/>
      <line x1="386" y1="188" x2="354" y2="240" stroke="#3E2723" strokeWidth="2"/>
      {[28,70,112,154,196,238,280].map(x=><rect key={x} x={x} y="228" width="8" height="42" rx="3" fill="#8D6E63"/>)}
      <rect x="28" y="238" width="260" height="8" rx="3" fill="#8D6E63"/>
      <rect x="28" y="253" width="260" height="8" rx="3" fill="#8D6E63"/>
      {[0,1,2,3].map(row=>[38,80,122,164,206,248,290].map(x=>(
        <g key={`${row}-${x}`}>
          <rect x={x+row*4} y={278+row*14} width="6" height="22" fill="#388E3C"/>
          <ellipse cx={x+3+row*4} cy={276+row*14} rx="10" ry="8" fill="#66BB6A"/>
        </g>
      )))}
      <rect x="55" y="174" width="10" height="58" fill="#6D4C41"/>
      <circle cx="60" cy="158" r="34" fill="#4CAF50"/>
      <circle cx="45" cy="168" r="22" fill="#66BB6A"/>
      <circle cx="75" cy="170" r="20" fill="#43A047"/>
      <rect x="198" y="244" width="72" height="36" rx="6" fill="#FBC02D"/>
      <rect x="193" y="251" width="32" height="23" rx="4" fill="#F57F17"/>
      <circle cx="213" cy="282" r="14" fill="#37474F"/>
      <circle cx="213" cy="282" r="8"  fill="#607D8B"/>
      <circle cx="252" cy="282" r="12" fill="#37474F"/>
      <circle cx="252" cy="282" r="7"  fill="#607D8B"/>
      <ellipse cx="130" cy="239" rx="22" ry="10" fill="#8D6E63"/>
      <rect x="110" y="214" width="42" height="28" rx="4" fill="#A1887F"/>
      <ellipse cx="131" cy="214" rx="22" ry="8" fill="#BCAAA4"/>
      <circle cx="120" cy="224" r="5" fill="#F44336"/>
      <circle cx="131" cy="221" r="5" fill="#FF9800"/>
      <circle cx="142" cy="224" r="5" fill="#4CAF50"/>
      <circle cx="432" cy="175" r="30" fill="#2E7D32" opacity=".92"/>
      <circle cx="432" cy="175" r="25" fill="none" stroke="#66BB6A" strokeWidth="1.5" strokeDasharray="4 3"/>
      <text x="432" y="170" textAnchor="middle" fill="white" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif">100%</text>
      <text x="432" y="182" textAnchor="middle" fill="white" fontSize="7.5" fontFamily="sans-serif">ORGANIC</text>
    </svg>
  )
}
