# PerfectSync PreStar란

VRM 모델에 **퍼펙트 싱크** 표정을 만들어 VRM으로 내보내는 Windows 앱입니다.

퍼펙트 싱크는 iPhone이 인식하는 얼굴 움직임 52종류(입·눈·눈썹 등)를 그대로 모델에 반영하는 방식입니다. Warudo나 VSeeFace 같은 앱에서 쓸 수 있습니다.

::: info 스크린샷에 대해
이 설명서의 화면 이미지는 일본어 화면입니다. 본문의 버튼 이름은 앱의 한국어 표시에 맞췄습니다.
:::

## 이 앱으로 할 수 있는 것

- **52개 표정 자동 생성**: VRoid 모델이라면 얼굴 형태로 자동으로 만듭니다.
- **표정 타입**: 움직임을 3가지 타입 중에서 고릅니다. → [표정 타입 A / B / C](./patterns)
- **특수 효과**: 볼 홍조·하트 눈·눈물 등을 더할 수 있습니다. → [특수 효과](./special-effects)
- **표정 조정**: 표정마다 슬라이더로 조정합니다. → [표정 조정하기](./edit)
- **룩**: 선·빛·그림자 등 외형을 다듬습니다. → [룩](./look)
- **품질 진단**: 무너진 표정을 한꺼번에 찾습니다. → [품질 진단](./quality)
- **움직여서 확인·녹화·VMC 송신**: iPhone이나 VMC의 움직임으로 확인하거나, 현재 표정을 다른 앱으로 보낼 수 있습니다. → [iFacialMocap·VMC](./mocap)
- **표정 시트**: 표정 목록 이미지를 만듭니다. → [표정 시트](./sheet)
- **설정 이어받기**: 다른 모델에서 표정 설정을 복사할 수 있습니다. → [모델 불러오기](./load)

### 모델별 지원표 {#model-support}

VRoid Studio로 만든 모델이 주 대상입니다.「VRM 0.x / 1.x」는 VRoid Studio 1.x 이후로 만든 모델, 「VRoid 베타판」은 VRoid Studio 베타판(0.x)으로 만든 모델입니다.

| 기능 | VRM 0.x | VRM 1.x | VRoid 베타판 | VRoid 이외 |
|---|:---:|:---:|:---:|:---:|
| 52개 표정 생성 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※4 | <span class="mark-part">△</span> ※1 |
| 표정 타입 A / B / C | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> | <span class="mark-no">×</span> |
| 특수 효과 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※2 | <span class="mark-part">△</span> ※2 |
| 깜빡임 모양(감은 눈／웃는 눈) | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> | <span class="mark-no">×</span> |
| 표정 조정·룩·품질 진단 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |
| 움직여서 확인·녹화 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |
| 설정 이어받기 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※3 | <span class="mark-part">△</span> ※3 |
| VRM 내보내기 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |

※1 모델에 있는 형태를 할당합니다. 새 형태는 만들지 않습니다.<br>
※2 얼굴 피부와 눈동자의 머티리얼을 고르면 쓸 수 있습니다(실험적).<br>
※3 같은 이름의 형태가 있는 표정만 이어받을 수 있습니다.<br>
※4 얼굴 구조가 현재 VRoid와 달라 자동으로 만들 수 없습니다. 모델에 있는 형태(눈 깜빡임, 입, 눈썹 등)를 할당합니다(실험적).

::: details 가공한 VRoid 모델의 기준
| 모델 상태 | 지원 |
|---|:---:|
| '투명 메시 삭제'로 내보냄 | <span class="mark-ok">○</span> |
| HANA APP 등으로 퍼펙트 싱크나 흔들리는 부분을 설정함 | <span class="mark-ok">○</span>(불러오기 화면에서 '예 (VRoid)' 선택) |
| Blender·Unity 등으로 크게 수정함 | <span class="mark-part">△</span>(얼굴 정점이나 UV를 크게 바꿨다면 만들 수 없는 경우가 있습니다) |

표는 기준일 뿐입니다. 모델 구조에 따라 제대로 동작하지 않을 수 있습니다.
:::

## 작업 순서

화면 위의 3단계를 차례로 진행합니다.

1. **불러오기**: 모델을 불러옵니다. → [모델 불러오기](./load)
2. **생성**: 퍼펙트 싱크 표정을 만듭니다. → [표정 생성하기](./create)
3. **조정**: 표정을 확인하고 필요하면 고칩니다. → [표정 조정하기](./edit)

마지막으로 **저장**하고 **VRM 내보내기**로 내보냅니다. → [저장과 내보내기](./export)

::: tip 처음 사용할 때
처음 실행할 때 나오는 '가이드 시작'을 누르면 실제 화면에서 조작을 안내합니다. 나중에 앱 설정에서도 볼 수 있습니다.
:::
