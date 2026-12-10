/*
Copyright 2023 Alexander Herzog

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

import {language} from './Language.js';
import {zoomIn, zoomOut, showConfirmationMessage, fileNew, fileLoad, fileLodeJSON, fileLoadDrag, fileLoadDragEnter, fileLoadDragLeave, fileLoadDrop, fileLoadFromLocalStorage, fileSave, showFileSidebar, showTemplatesSidebar, showMoreSidebar, allowDrop, canvasDrop, addEdgeClick, canvasClick, deleteSelectedElement, updateLoadFromBrowserVisible, generalAllowDrop, generalDrop} from "./Editor.js";
import {loadExample} from "./Example.js";
import {startAnimation, animationPlayPause, animationSingleTimeStep, animationFastForward} from "./Animator.js";
import {processSeries} from "./Series.js";
import {isDesktopApp} from "./Tools.js";

/* Select color mode */

let selectedColorMode=localStorage.getItem('selectedColorMode');
if (selectedColorMode==null) selectedColorMode=(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)?"dark":"light";
document.documentElement.dataset.bsTheme=selectedColorMode;

/* Language */

modalMessageOkButton.innerHTML=" "+language.dialog.Ok;
modalConfirmationYesButton.innerHTML=" "+language.dialog.Yes;
modalConfirmationNoButton.innerHTML=" "+language.dialog.No;

tabHome.innerHTML=" "+language.tabFile.title;
tabHomeFileNew.innerHTML=" "+language.tabFile.modelNew;
fileLoadDropTarget.innerHTML=" "+language.tabFile.modelLoad+"<br><small style='font-size: 9pt;'>"+language.tabFile.modelLoadDragDrop+"</small>";
if (typeof(fileLoadFromBrowser)!='undefined' && fileLoadFromBrowser!=null) fileLoadFromBrowser.innerHTML=" "+language.tabFile.modelLoadFromBrowser;
tabHomeFileSave.innerHTML=" "+language.tabFile.modelSave;
tabHomeExamples.innerHTML=language.tabFile.examples;
tabHomeExamples0.innerHTML=" "+language.tabFile.exampleSimple;
tabHomeExamples1.innerHTML=" "+language.tabFile.exampleControl;
tabHomeExamples2.innerHTML=" "+language.tabFile.exampleImpatienceRetry;
tabHomeExamples3.innerHTML=" "+language.tabFile.examplePolicy;
tabHomeExamples4.innerHTML=" "+language.tabFile.examplePushPull;
tabHomeExamples5.innerHTML=" "+language.tabFile.exampleBusStopp;
tabHomeExamples6.innerHTML=" "+language.tabFile.exampleGalton;
tabHomeExtended.innerHTML=language.tabFile.extended;
tabHomeParameterSeries.innerHTML=" "+language.tabFile.extendedParameterSeries;
tabHomeHelp.innerHTML=language.tabFile.help;
if (!isDesktopApp) {
  tabHomeHelpDownload.innerHTML=" "+language.tabFile.extendedDownloadApp;
  tabHomeHelpDownload.title=language.tabFile.extendedDownloadAppInfo;
} else {
  tabHomeHelpDownload.style.display="none";
}
tabHomeHelpSettings.innerHTML=" "+language.tabFile.settings;
tabHomeHelpInfo.innerHTML=" "+language.tabFile.helpInfo;
const infoPageUrl='info'+((document.documentElement.lang=='de')?'_de':'')+'.html';
tabHomeHelpTutorial.innerHTML=" "+language.tabFile.helpTutorial;
tabHomeHelpTutorial.onclick=()=>{if (isDesktopApp) Neutralino.window.create('/'+infoPageUrl+'?tutorial'); else window.open(infoPageUrl+'?tutorial');}
tabHomeHelpQT.innerHTML=" "+language.tabFile.helpQueueingTheory;
tabHomeHelpQT.onclick=()=>{if (isDesktopApp) Neutralino.window.create('/'+infoPageUrl+'?qt'); else window.open(infoPageUrl+'?qt');}
tabHomeHelpGlossary.innerHTML=" "+language.tabFile.helpGlossary;
tabHomeHelpGlossary.onclick=()=>{if (isDesktopApp) Neutralino.window.create('/'+infoPageUrl+'?glossary'); else window.open(infoPageUrl+'?glossary');}

helpInfoText1.innerHTML=language.tabFile.helpInfoText1;
helpInfoText2.innerHTML=language.tabFile.helpInfoText2;
helpInfoURL.innerHTML=" "+language.tabFile.helpGitHub;
helpInfoURL.onclick=()=>{if (isDesktopApp) Neutralino.os.open(language.tabFile.helpGitHubURL); else window.open(language.tabFile.helpGitHubURL);}
if (!isDesktopApp) {
  helpInfoImprintURL.innerHTML=language.tabFile.helpGitHubImprint;
  helpInfoImprintURL.onclick=()=>window.open(language.tabFile.helpGitHubImprintURL);
  helpInfoPrivacyURL.innerHTML=language.tabFile.helpGitHubPrivacy;
  helpInfoPrivacyURL.onclick=()=>window.open(language.tabFile.helpGitHubPrivacyURL);
} else {
  helpInfoImprintURL.style.display="none";
  helpInfoPrivacyURL.style.display="none";
}
helpInfoQTURL.innerHTML=language.tabFile.helpHome;
helpInfoQTURL.onclick=()=>{if (isDesktopApp) Neutralino.os.open(language.tabFile.helpHomeURL); else window.open(language.tabFile.helpHomeURL);}
if (!isDesktopApp) helpInfoText3.innerHTML=language.tabFile.helpInfoText3;

tabStation.innerHTML=" "+language.tabStation.title;
tabStationInfo.innerHTML=language.tabStation.info+(("ontouchstart" in document.documentElement)?('<div style="font-size: 75%; margin-top: 10px;">('+language.tabStation.infoTouch+')</div>'):'');

tabEdge.innerHTML=" "+language.tabEdge.title;
tabEdgeInfo.innerHTML=language.tabEdge.info;
tabEdgeButton.innerHTML=" "+language.tabEdge.stop;

tabAnimation.innerHTML=" "+language.tabAnimation.title;
animationSpeedLabel.innerHTML=language.tabAnimation.speed;
animationPlayPauseButtonOuter.title=language.tabAnimation.playPauseInfo;
animationStepButtonOuter.title=language.tabAnimation.StepInfo;
animationFastForwardButton.innerHTML=" "+language.tabAnimation.simulation;
animationFastForwardButton.title=language.tabAnimation.simulationInfo;
tabAnimationSimInfo.innerHTML=language.tabAnimation.simulationDropDown;
tabAnimationSim0.innerHTML=language.tabAnimation.simulationDropDown1Mio;
tabAnimationSim1.innerHTML="<b>"+language.tabAnimation.simulationDropDown5Mio+"</b>";
tabAnimationSim2.innerHTML=language.tabAnimation.simulationDropDown10Mio;
tabAnimationSim3.innerHTML=language.tabAnimation.simulationDropDown25Mio;
tabAnimationSim4.innerHTML=language.tabAnimation.simulationDropDown100Mio;

function initMenuButton(id, title, tooltip) {
  if (title!=null && title!="") document.querySelector("#"+id+" .menuButtonTitle").innerHTML=" "+title;
  document.querySelector("#"+id).title=tooltip;
}

initMenuButton('file_button',language.tabFile.button,language.tabFile.buttonHint);
initMenuButton('add_station',language.tabStation.button,language.tabStation.buttonHint);
initMenuButton('add_edge',language.tabEdge.button,language.tabEdge.buttonHint);
initMenuButton('animation_button',language.tabAnimation.button,language.tabAnimation.buttonHint);
initMenuButton('zoom_button_in',null,language.tabAnimation.buttonHintZoomIn);
initMenuButton('zoom_button_out',null,language.tabAnimation.buttonHintZoomOut);

/* Connecting module functions with click handlers */

zoom_button_in.onclick=()=>zoomIn();
zoom_button_out.onclick=()=>zoomOut();

tabHomeFileNew.onclick=()=>fileNew();
fileLoadDropTarget.onclick=()=>fileLoad();
fileLoadDropTarget.ondragover=e=>fileLoadDrag(e);
fileLoadDropTarget.ondragenter=e=>fileLoadDragEnter(e);
fileLoadDropTarget.ondragleave=e=>fileLoadDragLeave(e);
fileLoadDropTarget.ondrop=e=>fileLoadDrop(e);
if (typeof(fileLoadFromBrowser)!='undefined' && fileLoadFromBrowser!=null) fileLoadFromBrowser.onclick=()=>fileLoadFromLocalStorage();
tabHomeFileSave.onclick=()=>fileSave();

file_button.onclick=()=>showFileSidebar();
add_station.onclick=()=>showTemplatesSidebar();

tabHomeHelpInfo.onclick=()=>showMoreSidebar();

navbar.ondragover=e=>generalAllowDrop(e);
navbar.ondrop=e=>generalDrop(e);
sidebar.ondragover=e=>generalAllowDrop(e);
sidebar.ondrop=e=>generalDrop(e);

canvas_area.ondrop=e=>canvasDrop(e);
canvas_area.ondragover=e=>allowDrop(e);
canvas_area.onclick=e=>canvasClick(e);

tabEdgeButton.onclick=()=>addEdgeClick();
add_edge.onclick=()=>addEdgeClick();

tabHomeExamples0.onclick=()=>loadExample(0);
tabHomeExamples1.onclick=()=>loadExample(1);
tabHomeExamples2.onclick=()=>loadExample(2);
tabHomeExamples3.onclick=()=>loadExample(3);
tabHomeExamples4.onclick=()=>loadExample(4);
tabHomeExamples5.onclick=()=>loadExample(5);
tabHomeExamples6.onclick=()=>loadExample(6);
tabHomeHelpSettings.onclick=()=>showSettingsDialog();

animation_button.onclick=()=>startAnimation();
animationPlayPauseButtonOuter.onclick=()=>animationPlayPause();
animationStepButtonOuter.onclick=()=>animationSingleTimeStep();
animationFastForwardButton.onclick=()=>animationFastForward(5);
tabAnimationSim0.onclick=()=>animationFastForward(1);
tabAnimationSim1.onclick=()=>animationFastForward(5);
tabAnimationSim2.onclick=()=>animationFastForward(10);
tabAnimationSim3.onclick=()=>animationFastForward(25);
tabAnimationSim4.onclick=()=>animationFastForward(100);

tabHomeParameterSeries.onclick=()=>processSeries();

/* Connecting module functions with key handlers */

canvas_area.addEventListener("keydown",event=>{if (event.key=='Delete') deleteSelectedElement();});

/* Online/Offline specific functions */

if (isDesktopApp) HomepageLink.onclick=()=>{Neutralino.os.open(HomepageLink.href); return false;}
tabHomeHelpDownload.onclick=()=>fileDownloadApp();

/* Show or hide browser storage load button */

updateLoadFromBrowserVisible();

/* Load example via URL */

const exampleKeywords=[
  {keywords: ['ErlangC','MMc'], example: 0},
  {keywords: ['Control','Steuerung','Batch'], example: 1},
  {keywords: ['Impatience','Retry','Ungeduld','Wiederholer','Callcenter'], example: 2},
  {keywords: ['Sequence','Reihenfolge','FIFO','FCFS','LIFO','LCFS'], example: 3},
  {keywords: ['Push','Pull'], example: 4},
  {keywords: ['HitchhikersParadox','Wartezeitparadoxon','BusStoppParadox','BusStoppParadoxon'], example: 5},
];

if (window.location.search.startsWith("?")) {
  const exampleModelName=window.location.search.substring(1).toLocaleLowerCase();
  exampleKeywords.filter(example=>example.keywords.map(keyword=>keyword.toLowerCase()).indexOf(exampleModelName)>=0).forEach(example=>loadExample(example.example));
}

/* Start */

document.addEventListener('readystatechange',event=>{if (event.target.readyState=="complete") {
  if (isDesktopApp) {
    document.querySelector("nav h1").style.display="none";
  } else {
    document.querySelector("nav h1").onclick=()=>showMoreSidebar();
  }
  mainContent.style.display="";
  infoLoading.style.display="none";
  const lastModel=localStorage.getItem("current_model");
  if (lastModel!=null) {
    showConfirmationMessage(language.restore.title,language.restore.question,()=>fileLodeJSON(lastModel));
  }
}});


/*
* Menu function: File | Download app
*/
function fileDownloadApp() {
  document.getElementById('modalAreaTitle').innerHTML=language.tabFile.extendedDownloadApp;
  const body=document.getElementById('modalAreaBody');
  const footer=document.getElementById('modalAreaFooter');
  body.innerHTML="";
  footer.innerHTML="";
  let div, button;

  /* Info text */
  body.appendChild(div=document.createElement("div"));
  div.innerHTML=language.tabFile.extendedDownloadAppInfo+":";

  /* Buttons line */
  body.appendChild(div=document.createElement("div"));
  div.style.marginTop="10px";

  /* Download exe */
  div.appendChild(button=document.createElement("button"));
  button.type="button";
  button.className="btn btn-success bi-windows";
  button.innerHTML=" "+language.tabFile.extendedDownloadAppExe;
  button.style.marginRight="10px";
  button.onclick=()=>{
    const element = document.createElement('a');
    element.setAttribute('href','https://github.com/A-Herzog/MiniWarteschlangensimulator/releases/latest/download/MiniWarteschlangensimulator.exe');
    element.setAttribute('target','_blank');
    element.style.display='none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

    /* Download zip */
  div.appendChild(button=document.createElement("button"));
  button.type="button";
  button.className="btn btn-success bi-file-zip";
  button.innerHTML=" "+language.tabFile.extendedDownloadAppZip;
  button.onclick=()=>{
    const element = document.createElement('a');
    element.setAttribute('href','https://github.com/A-Herzog/MiniWarteschlangensimulator/releases/latest/download/MiniWarteschlangensimulator_Linux_MacOS.zip');
    element.setAttribute('target','_blank');
    element.style.display='none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  /* GitHub link */
  body.appendChild(div=document.createElement("div"));
  div.style.marginTop="10px";
  div.innerHTML=language.tabFile.extendedDownloadAppGitHub;

  /* Close button */
  footer.appendChild(button=document.createElement("button"));
  button.type="button";
  button.className="btn btn-danger bi-x-circle";
  button.dataset.bsDismiss="modal";
  button.innerHTML=" "+language.dialog.Close;

  /* Start dialog */
  const browserDialog=new bootstrap.Modal(document.getElementById('modalArea'),{});
  browserDialog.show();
}

/*
* Menu function: File | Settings
*/
function showSettingsDialog() {
  document.getElementById('modalAreaTitle').innerHTML=language.tabFile.settings;
  const body=document.getElementById('modalAreaBody');
  const footer=document.getElementById('modalAreaFooter');
  body.innerHTML="";
  footer.innerHTML="";
  let div, label, option, button;

  /* Language */
  body.appendChild(div=document.createElement("div"));
  div.appendChild(label=document.createElement("label"));
  label.className="form-label";
  label.innerHTML=language.tabFile.settingsLanguage+":";
  label.style.paddingRight="5px";
  label.htmlFor="id-language-select";
  const selectLanguage=document.createElement("select");
  div.appendChild(selectLanguage);
  selectLanguage.className="form-select";
  selectLanguage.id="id-language-select";
  label.style.marginBottom="0";
  selectLanguage.appendChild(option=document.createElement("option"));
  const selectLanguageOptionSystem=option;
  option.value="0";
  selectLanguage.appendChild(option=document.createElement("option"));
  option.innerHTML=language.tabFile.settingsLanguageEnglish;
  option.value="1";
  selectLanguage.appendChild(option=document.createElement("option"));
  option.innerHTML=language.tabFile.settingsLanguageGerman;
  option.value="2";

  /* Color theme */
  body.appendChild(div=document.createElement("div"));
  div.appendChild(label=document.createElement("label"));
  label.className="form-label";
  label.innerHTML=language.tabFile.settingsTheme+":";
  label.style.paddingRight="5px";
  label.htmlFor="id-theme-select";
  label.style.marginTop="15px";
  label.style.marginBottom="0";
  const selectTheme=document.createElement("select");
  div.appendChild(selectTheme);
  selectTheme.className="form-select";
  selectTheme.id="id-theme-select";
  selectTheme.appendChild(option=document.createElement("option"));
  option.innerHTML=language.tabFile.settingsSystemDefault;
  const selectThemeOptionSystem=option;
  option.value="0";
  selectTheme.appendChild(option=document.createElement("option"));
  option.innerHTML=language.tabFile.settingsColorLight;
  option.value="1";
  selectTheme.appendChild(option=document.createElement("option"));
  option.innerHTML=language.tabFile.settingsColorDark;
  option.value="2";

  /* Load language settings */
  let userLang=(navigator.language || navigator.userLanguage).toLocaleLowerCase();
  if (userLang.indexOf('-')>0) userLang=userLang.substring(0,userLang.indexOf('-'));
  const isSystemGerman=userLang=='de';
  const systemLanguage=isSystemGerman?language.tabFile.settingsLanguageGerman:language.tabFile.settingsLanguageEnglish;
  selectLanguageOptionSystem.innerHTML=language.tabFile.settingsSystemDefault+" ("+systemLanguage+")";
  const selectedLanguage=localStorage.getItem('selectedLanguage');
  if (selectedLanguage==null) {
    selectLanguage.value=0;
  } else {
    selectLanguage.value=(selectedLanguage=='de')?2:1;
  }

  /* Load color theme settings */
  const systemDarkMode=window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const systemColorMode=systemDarkMode?language.tabFile.settingsColorDark:language.tabFile.settingsColorLight;
  selectThemeOptionSystem.innerHTML=language.tabFile.settingsSystemDefault+" ("+systemColorMode+")";
  let selectedColorMode=localStorage.getItem('selectedColorMode');
  if (selectedColorMode==null) {
    selectTheme.value=0;
  } else {
    selectTheme.value=(document.documentElement.dataset.bsTheme=='dark')?2:1;
  }

  /* Ok button */
  footer.appendChild(button=document.createElement("button"));
  button.type="button";
  button.className="btn btn-primary bi-check";
  button.dataset.bsDismiss="modal";
  button.onclick=()=>{
    /* Set language */
    let newLanguage='';
    switch (parseInt(selectLanguage.value)) {
      case 0:
        localStorage.removeItem('selectedLanguage');
        newLanguage=isSystemGerman?'de':'en';
        break;
      case 1:
        localStorage.setItem('selectedLanguage','default');
        newLanguage='en';
        break;
      case 2:
        localStorage.setItem('selectedLanguage','de');
        newLanguage='de';
        break;
    }
    if (newLanguage!=document.documentElement.lang) setTimeout(()=>window.location.reload(),1);
    /* Set color mode */
    switch (parseInt(selectTheme.value)) {
      case 0:
        localStorage.removeItem('selectedColorMode');
        document.documentElement.dataset.bsTheme=systemDarkMode?'dark':'light';
        break;
      case 1:
        localStorage.setItem('selectedColorMode','light');
        document.documentElement.dataset.bsTheme='light';
        break;
      case 2:
        localStorage.setItem('selectedColorMode','dark');
        document.documentElement.dataset.bsTheme='dark';
        break;
    }
  };
  button.innerHTML=" "+language.dialog.Ok;

  /* Cancel button */
  footer.appendChild(button=document.createElement("button"));
  button.type="button";
  button.className="btn btn-danger bi-x-circle";
  button.dataset.bsDismiss="modal";
  button.innerHTML=" "+language.dialog.Cancel;

  /* Start dialog */
  const browserDialog=new bootstrap.Modal(document.getElementById('modalArea'),{});
  browserDialog.show();
}
